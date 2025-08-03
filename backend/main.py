# drainage_backend/main.py
from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base
from sqlalchemy import Column, Integer, String, DateTime, func, Text, select
from geoalchemy2 import Geometry, WKTElement # For PostGIS
from datetime import datetime
from pydantic import BaseModel, Field
from pydantic_settings import BaseSettings
from typing import Optional, List
from dotenv import load_dotenv
import os

# Load environment variables from .env file
load_dotenv()

# --- Configuration ---
class Settings(BaseSettings):
    DATABASE_URL: str = os.getenv("DATABASE_URL")
    # For local testing, ensure your .env file is correctly set up.

settings = Settings()

# --- Database Setup ---
DATABASE_URL = settings.DATABASE_URL
if not DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable is not set. Please create a .env file.")

engine = create_async_engine(DATABASE_URL, echo=True) # echo=True for SQL logging

AsyncSessionLocal = async_sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False # Essential for allowing model instances to be used outside the session
)

Base = declarative_base()

# --- Database Models ---
class Incident(Base):
    __tablename__ = "incidents"

    report_id = Column(Integer, primary_key=True, index=True)
    timestamp_submitted = Column(DateTime, default=datetime.utcnow)
    # Geometry type for latitude/longitude, SRID 4326 is for WGS84 (lat/lon)
    location = Column(Geometry(geometry_type='POINT', srid=4326), nullable=False)
    incident_type = Column(String, index=True, nullable=False)
    description = Column(Text, nullable=True)
    photo_url = Column(String, nullable=True)
    current_status = Column(String, default="Received", index=True, nullable=False) # e.g., Received, Under Review, In Progress, Resolved, Closed
    assigned_to_team = Column(String, nullable=True)
    assigned_to_person = Column(String, nullable=True)
    resolution_notes = Column(Text, nullable=True)
    timestamp_resolved = Column(DateTime, nullable=True)
    timestamp_closed = Column(DateTime, nullable=True)
    reporter_email = Column(String, nullable=True)
    reporter_phone = Column(String, nullable=True)

    def __repr__(self):
        return f"<Incident(id={self.report_id}, type='{self.incident_type}', status='{self.current_status}')>"

# --- Pydantic Schemas (for request/response validation) ---
class IncidentCreate(BaseModel):
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    incident_type: str = Field(..., max_length=100)
    description: Optional[str] = Field(None, max_length=1000)
    photo_url: Optional[str] = Field(None, description="URL to the uploaded photo in cloud storage")
    reporter_email: Optional[str] = Field(None, max_length=100)
    reporter_phone: Optional[str] = Field(None, max_length=20)

    class Config:
        json_schema_extra = {
            "example": {
                "latitude": 9.9312,
                "longitude": 76.2673,
                "incident_type": "Clogged Drain",
                "description": "Drain overflowing badly, causing localized flooding on the street.",
                "photo_url": "https://example.com/image.jpg",
                "reporter_email": "citizen@example.com",
                "reporter_phone": "+919876543210"
            }
        }

class IncidentResponse(BaseModel):
    report_id: int
    timestamp_submitted: datetime
    latitude: float # Will be populated from ST_Y(location)
    longitude: float # Will be populated from ST_X(location)
    incident_type: str
    description: Optional[str]
    photo_url: Optional[str]
    current_status: str
    assigned_to_team: Optional[str]
    assigned_to_person: Optional[str]
    resolution_notes: Optional[str]
    timestamp_resolved: Optional[datetime]
    timestamp_closed: Optional[datetime]
    reporter_email: Optional[str]
    reporter_phone: Optional[str]

    class Config:
        from_attributes = True # Allows Pydantic to read ORM models

class IncidentUpdateStatus(BaseModel):
    current_status: str = Field(..., pattern="^(Received|Under Review|Assigned to Team|In Progress|Resolved|Closed)$")
    resolution_notes: Optional[str] = None
    assigned_to_team: Optional[str] = None
    assigned_to_person: Optional[str] = None

# --- FastAPI App Initialization ---
app = FastAPI(
    title="Drainage Issue Reporting System API",
    description="API for citizens to report drainage issues and for officials to manage them.",
    version="0.1.0",
)

# --- Database Dependency (for FastAPI) ---
async def get_db():
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()

# --- API Endpoints ---

# Endpoint 1: Create a new incident report
@app.post("/api/reports/", response_model=IncidentResponse, status_code=201)
async def create_incident(incident: IncidentCreate, db: AsyncSession = Depends(get_db)):
    # Construct the PostGIS POINT geometry from latitude and longitude
    point_wkt_element = WKTElement(f"POINT({incident.longitude} {incident.latitude})", srid=4326)

    db_incident = Incident(
        location=point_wkt_element, # Assign the WKTElement to the Geometry column
        incident_type=incident.incident_type,
        description=incident.description,
        photo_url=incident.photo_url,
        reporter_email=incident.reporter_email,
        reporter_phone=incident.reporter_phone
    )
    db.add(db_incident)
    await db.commit()
    await db.refresh(db_incident) # Refresh to get auto-generated fields like report_id

    # Manually populate latitude/longitude for the response model as they are derived from 'location'
    response_incident = IncidentResponse.model_validate(db_incident)
    response_incident.latitude = incident.latitude # For new creation, use input lat
    response_incident.longitude = incident.longitude # For new creation, use input lon

    return response_incident

# Endpoint 2: Get a single incident by ID
@app.get("/api/reports/{report_id}", response_model=IncidentResponse)
async def read_incident(report_id: int, db: AsyncSession = Depends(get_db)):
    from geoalchemy2 import functions as ga_func # Import here or globally

    # Select the incident and extract latitude (ST_Y) and longitude (ST_X) directly in the query
    result = await db.execute(
        select(
            Incident.report_id,
            Incident.timestamp_submitted,
            ga_func.st_y(Incident.location).label("latitude"), # ST_Y is latitude
            ga_func.st_x(Incident.location).label("longitude"), # ST_X is longitude
            Incident.incident_type,
            Incident.description,
            Incident.photo_url,
            Incident.current_status,
            Incident.assigned_to_team,
            Incident.assigned_to_person,
            Incident.resolution_notes,
            Incident.timestamp_resolved,
            Incident.timestamp_closed,
            Incident.reporter_email,
            Incident.reporter_phone
        ).where(Incident.report_id == report_id)
    )
    db_incident_data = result.first()

    if db_incident_data is None:
        raise HTTPException(status_code=404, detail="Incident not found")

    # Convert the Row into a dictionary that matches IncidentResponse fields
    incident_dict = db_incident_data._asdict()
    return IncidentResponse(**incident_dict)


# Endpoint 3: Update incident status (Admin only - no auth implemented yet)
@app.patch("/api/reports/{report_id}/status", response_model=IncidentResponse)
async def update_incident_status(
    report_id: int,
    update_data: IncidentUpdateStatus,
    db: AsyncSession = Depends(get_db)
):
    # First, retrieve the incident
    result = await db.execute(select(Incident).where(Incident.report_id == report_id))
    db_incident = result.scalar_one_or_none()

    if db_incident is None:
        raise HTTPException(status_code=404, detail="Incident not found")

    # Update fields
    db_incident.current_status = update_data.current_status
    db_incident.resolution_notes = update_data.resolution_notes
    db_incident.assigned_to_team = update_data.assigned_to_team
    db_incident.assigned_to_person = update_data.assigned_to_person

    # Set resolved/closed timestamps if status changes
    if db_incident.current_status == "Resolved" and not db_incident.timestamp_resolved:
        db_incident.timestamp_resolved = datetime.utcnow()
    if db_incident.current_status == "Closed" and not db_incident.timestamp_closed:
        db_incident.timestamp_closed = datetime.utcnow()

    await db.commit()
    await db.refresh(db_incident)

    # Convert PostGIS geometry back to lat/lon for the response
    from geoalchemy2 import functions as ga_func
    coords_result = await db.execute(
        select(ga_func.st_x(Incident.location), ga_func.st_y(Incident.location)).where(Incident.report_id == db_incident.report_id)
    )
    lon, lat = coords_result.first()

    response_incident = IncidentResponse.model_validate(db_incident)
    response_incident.latitude = lat
    response_incident.longitude = lon

    return response_incident


# --- Lifespan Events (for creating tables) ---
@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        # Create tables if they don't exist
        await conn.run_sync(Base.metadata.create_all)
    print("Database tables created/checked.")

# --- CORS Middleware (Crucial for Frontend Communication) ---
from fastapi.middleware.cors import CORSMiddleware

origins = [
    "http://localhost:3000",  # Replace with your frontend URL(s)
    "http://localhost:5173",  # Common for Vite React apps
    "http://localhost:8080",  # Common for Vue/Angular
    # Add your deployed frontend URL here when available
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allows all headers
)