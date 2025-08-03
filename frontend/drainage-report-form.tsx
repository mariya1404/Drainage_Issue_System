"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { LanguageSelector } from "./components/language-selector"
import { AlertCircle, CheckCircle2, Search, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Upload, AlertTriangle } from "lucide-react"

// Translation resources directly in the component
const translations = {
  en: {
    reportDrainageIssue: "Report Drainage Issue",
    helpCommunity: "Help us keep our community safe by reporting drainage-related problems in your area",
    typeOfIssueRequired: "Type of Issue *",
    selectOption: "Select an option",
    cloggedDrain: "Clogged Drain",
    overflowingManhole: "Overflowing Manhole",
    missingManholeCover: "Missing Manhole Cover",
    foulOdorPollution: "Foul Odor/Pollution",
    damagedGrate: "Damaged Grate",
    other: "Other",
    locationInformation: "Location Information *",
    streetAddress: "Street Address",
    streetAddressPlaceholder: "123 Main Street, City, State",
    coordinates: "Latitude, Longitude (Optional)",
    coordinatesPlaceholder: "40.7128, -74.0060",
    locationHelp: "Search for your location above or enter the address manually.",
    searchLocation: "Search for location...",
    locationSuggestions: "Location Suggestions",
    detailedDescription: "Detailed Description *",
    descriptionPlaceholder:
      "Provide details about the issue, e.g., extent of flooding, specific odor, size of opening...",
    uploadPhoto: "Upload Photo (Optional)",
    contactInfo: "Your Contact Info *",
    email: "Email",
    emailPlaceholder: "your.email@example.com",
    phoneNumber: "Phone Number",
    phonePlaceholder: "(555) 123-4567",
    contactHelp: "Provide at least one contact method for updates on your report.",
    submitReport: "Submit Report",
    submittingReport: "Submitting Report...",
    pleaseSelectIssueType: "Please select the type of issue",
    pleaseProvideLocation: "Please provide a location (street address or coordinates)",
    pleaseProvideDescription: "Please provide a detailed description",
    pleaseProvideContact: "Please provide either email or phone number for contact",
    pleaseEnterValidEmail: "Please enter a valid email address",
    pleaseEnterValidPhone: "Please enter a valid phone number",
    reportSubmittedSuccessfully: "Report Submitted Successfully!",
    thankYouMessage:
      "Thank you for reporting the drainage issue. We have received your report and will investigate it promptly.",
    redirectMessage: "You will be redirected to submit another report shortly...",
    footerMessage:
      "Your report helps us prioritize maintenance and keep our community safe. Thank you for your contribution.",
  },
  hi: {
    reportDrainageIssue: "जल निकासी समस्या की रिपोर्ट करें",
    helpCommunity: "अपने क्षेत्र में जल निकासी संबंधी समस्याओं की रिपोर्ट करके हमारे समुदाय को सुरक्षित रखने में हमारी सहायता करें",
    typeOfIssueRequired: "समस्या का प्रकार *",
    selectOption: "एक विकल्प चुनें",
    cloggedDrain: "बंद नाली",
    overflowingManhole: "बहता हुआ मैनहोल",
    missingManholeCover: "गुम मैनहोल कवर",
    foulOdorPollution: "दुर्गंध/प्रदूषण",
    damagedGrate: "क्षतिग्रस्त जाली",
    other: "अन्य",
    locationInformation: "स्थान की जानकारी *",
    streetAddress: "सड़क का पता",
    streetAddressPlaceholder: "123 मुख्य सड़क, शहर, राज्य",
    coordinates: "अक्षांश, देशांतर (वैकल्पिक)",
    coordinatesPlaceholder: "40.7128, -74.0060",
    locationHelp: "ऊपर अपना स्थान खोजें या पता मैन्युअल रूप से दर्ज करें।",
    searchLocation: "स्थान खोजें...",
    locationSuggestions: "स्थान सुझाव",
    detailedDescription: "विस्तृत विवरण *",
    descriptionPlaceholder: "समस्या के बारे में विवरण प्रदान करें, जैसे बाढ़ की सीमा, विशिष्ट गंध, छेद का आकार...",
    uploadPhoto: "फोटो अपलोड करें (वैकल्पिक)",
    contactInfo: "आपकी संपर्क जानकारी *",
    email: "ईमेल",
    emailPlaceholder: "your.email@example.com",
    phoneNumber: "फोन नंबर",
    phonePlaceholder: "(555) 123-4567",
    contactHelp: "अपनी रिपोर्ट पर अपडेट के लिए कम से कम एक संपर्क विधि प्रदान करें।",
    submitReport: "रिपोर्ट जमा करें",
    submittingReport: "रिपोर्ट जमा की जा रही है...",
    pleaseSelectIssueType: "कृपया समस्या का प्रकार चुनें",
    pleaseProvideLocation: "कृपया स्थान प्रदान करें (सड़क का पता या निर्देशांक)",
    pleaseProvideDescription: "कृपया विस्तृत विवरण प्रदान करें",
    pleaseProvideContact: "कृपया संपर्क के लिए ईमेल या फोन नंबर प्रदान करें",
    pleaseEnterValidEmail: "कृपया एक वैध ईमेल पता दर्ज करें",
    pleaseEnterValidPhone: "कृपया एक वैध फोन नंबर दर्ज करें",
    reportSubmittedSuccessfully: "रिपोर्ट सफलतापूर्वक जमा की गई!",
    thankYouMessage: "जल निकासी समस्या की रिपोर्ट करने के लिए धन्यवाद। हमें आपकी रिपोर्ट मिल गई है और हम इसकी तुरंत जांच करेंगे।",
    redirectMessage: "आपको जल्द ही दूसरी रिपोर्ट जमा करने के लिए रीडायरेक्ट किया जाएगा...",
    footerMessage:
      "आपकी रिपोर्ट हमें रखरखाव को प्राथमिकता देने और हमारे समुदाय को सुरक्षित रखने में मदद करती है। आपके योगदान के लिए धन्यवाद।",
  },
  ta: {
    reportDrainageIssue: "வடிகால் பிரச்சினையை புகாரளிக்கவும்",
    helpCommunity:
      "உங்கள் பகுதியில் வடிகால் தொடர்பான பிரச்சினைகளை புகாரளிப்பதன் மூலம் எங்கள் சமூகத்தை பாதுகாப்பாக வைத்திருக்க எங்களுக்கு உதவுங்கள்",
    typeOfIssueRequired: "பிரச்சினையின் வகை *",
    selectOption: "ஒரு விருப்பத்தை தேர்ந்தெடுக்கவும்",
    cloggedDrain: "அடைக்கப்பட்ட வடிகால்",
    overflowingManhole: "நிரம்பி வழியும் மேன்ஹோல்",
    missingManholeCover: "காணாமல் போன மேன்ஹோல் கவர்",
    foulOdorPollution: "துர்நாற்றம்/மாசுபாடு",
    damagedGrate: "சேதமடைந்த கிரேட்",
    other: "மற்றவை",
    locationInformation: "இடத் தகவல் *",
    streetAddress: "தெரு முகவரி",
    streetAddressPlaceholder: "123 முக்கிய தெரு, நகரம், மாநிலம்",
    coordinates: "அட்சரேகை, தீர்க்கரேகை (விருப்பமானது)",
    coordinatesPlaceholder: "40.7128, -74.0060",
    locationHelp: "மேலே உங்கள் இடத்தைத் தேடுங்கள் அல்லது முகவரியை கைமுறையாக உள்ளிடுங்கள்.",
    searchLocation: "இடத்தைத் தேடுங்கள்...",
    locationSuggestions: "இட பரிந்துரைகள்",
    detailedDescription: "விரிவான விளக்கம் *",
    descriptionPlaceholder: "பிரச்சினை பற்றிய விவரங்களை வழங்கவும், எ.கா., வெள்ளத்தின் அளவு, குறிப்பிட்ட நாற்றம், திறப்பின் அளவு...",
    uploadPhoto: "புகைப்படம் பதிவேற்றவும் (விருப்பமானது)",
    contactInfo: "உங்கள் தொடர்பு தகவல் *",
    email: "மின்னஞ்சல்",
    emailPlaceholder: "your.email@example.com",
    phoneNumber: "தொலைபேசி எண்",
    phonePlaceholder: "(555) 123-4567",
    contactHelp: "உங்கள் புகாரில் புதுப்பிப்புகளுக்கு குறைந்தபட்சம் ஒரு தொடர்பு முறையை வழங்கவும்.",
    submitReport: "புகாரை சமர்ப்பிக்கவும்",
    submittingReport: "புகார் சமர்ப்பிக்கப்படுகிறது...",
    pleaseSelectIssueType: "தயவுசெய்து பிரச்சினையின் வகையை தேர்ந்தெடுக்கவும்",
    pleaseProvideLocation: "தயவுசெய்து இடத்தை வழங்கவும் (தெரு முகவரி அல்லது ஆயத்தொலைவுகள்)",
    pleaseProvideDescription: "தயவுசெய்து விரிவான விளக்கம் வழங்கவும்",
    pleaseProvideContact: "தயவுசெய்து தொடர்புக்கு மின்னஞ்சல் அல்லது தொலைபேசி எண்ணை வழங்கவும்",
    pleaseEnterValidEmail: "தயவுசெய்து சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்",
    pleaseEnterValidPhone: "தயவுசெய்து சரியான தொலைபேசி எண்ணை உள்ளிடவும்",
    reportSubmittedSuccessfully: "புகார் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
    thankYouMessage: "வடிகால் பிரச்சினையை புகாரளித்ததற்கு நன்றி. உங்கள் புகாரை நாங்கள் பெற்றுள்ளோம் மற்றும் உடனடியாக விசாரிப்போம்.",
    redirectMessage: "மற்றொரு புகாரை சமர்ப்பிக்க நீங்கள் விரைவில் திருப்பி விடப்படுவீர்கள்...",
    footerMessage:
      "உங்கள் புகார் பராமரிப்புக்கு முன்னுரிமை அளிக்கவும் எங்கள் சமூகத்தை பாதுகாப்பாக வைத்திருக்கவும் எங்களுக்கு உதவுகிறது. உங்கள் பங்களிப்புக்கு நன்றி.",
  },
  ml: {
    reportDrainageIssue: "ഡ്രെയിനേജ് പ്രശ്നം റിപ്പോർട്ട് ചെയ്യുക",
    helpCommunity:
      "നിങ്ങളുടെ പ്രദേശത്തെ ഡ്രെയിനേജ് സംബന്ധമായ പ്രശ്നങ്ങൾ റിപ്പോർട്ട് ചെയ്തുകൊണ്ട് ഞങ്ങളുടെ കമ്മ്യൂണിറ്റിയെ സുരക്ഷിതമായി നിലനിർത്താൻ ഞങ്ങളെ സഹായിക്കുക",
    typeOfIssueRequired: "പ്രശ്നത്തിന്റെ തരം *",
    selectOption: "ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക",
    cloggedDrain: "അടഞ്ഞ ഡ്രെയിൻ",
    overflowingManhole: "കവിഞ്ഞൊഴുകുന്ന മാൻഹോൾ",
    missingManholeCover: "നഷ്ടപ്പെട്ട മാൻഹോൾ കവർ",
    foulOdorPollution: "ദുർഗന്ധം/മലിനീകരണം",
    damagedGrate: "കേടായ ഗ്രേറ്റ്",
    other: "മറ്റുള്ളവ",
    locationInformation: "സ്ഥാന വിവരങ്ങൾ *",
    streetAddress: "തെരുവ് വിലാസം",
    streetAddressPlaceholder: "123 പ്രധാന തെരുവ്, നഗരം, സംസ്ഥാനം",
    coordinates: "അക്ഷാംശം, രേഖാംശം (ഓപ്ഷണൽ)",
    coordinatesPlaceholder: "40.7128, -74.0060",
    locationHelp: "മുകളിൽ നിങ്ങളുടെ സ്ഥാനം തിരയുക അല്ലെങ്കിൽ വിലാസം സ്വമേധയാ നൽകുക.",
    searchLocation: "സ്ഥാനം തിരയുക...",
    locationSuggestions: "സ്ഥാന നിർദ്ദേശങ്ങൾ",
    detailedDescription: "വിശദമായ വിവരണം *",
    descriptionPlaceholder:
      "പ്രശ്നത്തെക്കുറിച്ചുള്ള വിശദാംശങ്ങൾ നൽകുക, ഉദാ., വെള്ളപ്പൊക്കത്തിന്റെ വ്യാപ്തി, പ്രത്യേക ഗന്ധം, തുറസ്സിന്റെ വലുപ്പം...",
    uploadPhoto: "ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക (ഓപ്ഷണൽ)",
    contactInfo: "നിങ്ങളുടെ കോൺടാക്റ്റ് വിവരങ്ങൾ *",
    email: "ഇമെയിൽ",
    emailPlaceholder: "your.email@example.com",
    phoneNumber: "ഫോൺ നമ്പർ",
    phonePlaceholder: "(555) 123-4567",
    contactHelp: "നിങ്ങളുടെ റിപ്പോർട്ടിലെ അപ്‌ഡേറ്റുകൾക്കായി കുറഞ്ഞത് ഒരു കോൺടാക്റ്റ് രീതി നൽകുക.",
    submitReport: "റിപ്പോർട്ട് സമർപ്പിക്കുക",
    submittingReport: "റിപ്പോർട്ട് സമർപ്പിക്കുന്നു...",
    pleaseSelectIssueType: "ദയവായി പ്രശ്നത്തിന്റെ തരം തിരഞ്ഞെടുക്കുക",
    pleaseProvideLocation: "ദയവായി സ്ഥാനം നൽകുക (തെരുവ് വിലാസം അല്ലെങ്കിൽ കോർഡിനേറ്റുകൾ)",
    pleaseProvideDescription: "ദയവായി വിശദമായ വിവരണം നൽകുക",
    pleaseProvideContact: "ദയവായി കോൺടാക്റ്റിനായി ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ നമ്പർ നൽകുക",
    pleaseEnterValidEmail: "ദയവായി സാധുവായ ഇമെയിൽ വിലാസം നൽകുക",
    pleaseEnterValidPhone: "ദയവായി സാധുവായ ഫോൺ നമ്പർ നൽകുക",
    reportSubmittedSuccessfully: "റിപ്പോർട്ട് വിജയകരമായി സമർപ്പിച്ചു!",
    thankYouMessage: "ഡ്രെയിനേജ് പ്രശ്നം റിപ്പോർട്ട് ചെയ്തതിന് നന്ദി. ഞങ്ങൾക്ക് നിങ്ങളുടെ റിപ്പോർട്ട് ലഭിച്ചു, ഞങ്ങൾ അത് ഉടനടി അന്വേഷിക്കും.",
    redirectMessage: "മറ്റൊരു റിപ്പോർട്ട് സമർപ്പിക്കാൻ നിങ്ങളെ ഉടൻ റീഡയറക്ട് ചെയ്യും...",
    footerMessage:
      "നിങ്ങളുടെ റിപ്പോർട്ട് പരിപാലനത്തിന് മുൻഗണന നൽകാനും ഞങ്ങളുടെ കമ്മ്യൂണിറ്റിയെ സുരക്ഷിതമായി നിലനിർത്താനും ഞങ്ങളെ സഹായിക്കുന്നു. നിങ്ങളുടെ സംഭാവനയ്ക്ക് നന്ദി.",
  },
}

interface LocationSuggestion {
  display_name: string
  lat: string
  lon: string
  place_id: string
}

export default function DrainageReportForm() {
  const [currentLanguage, setCurrentLanguage] = useState<"en" | "hi" | "ta" | "ml">("en")

  // Translation function
  const t = (key: string) => {
    return translations[currentLanguage][key as keyof (typeof translations)["en"]] || key
  }

  const [formData, setFormData] = useState({
    incidentType: "",
    streetAddress: "",
    coordinates: "",
    description: "",
    email: "",
    phone: "",
    photo: null as File | null,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  // Location suggestions state
  const [searchQuery, setSearchQuery] = useState("")
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // Debounced search for location suggestions
  useEffect(() => {
    if (searchQuery.length < 3) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    const timeoutId = setTimeout(async () => {
      setIsSearching(true)
      try {
        // Using Nominatim API for geocoding (free OpenStreetMap service)
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            searchQuery,
          )}&limit=5&countrycodes=in&addressdetails=1`,
        )
        const data = await response.json()
        setSuggestions(data)
        setShowSuggestions(true)
      } catch (error) {
        console.error("Error fetching location suggestions:", error)
        setSuggestions([])
      } finally {
        setIsSearching(false)
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  const handleSuggestionClick = (suggestion: LocationSuggestion) => {
    const lat = Number.parseFloat(suggestion.lat)
    const lng = Number.parseFloat(suggestion.lon)

    setFormData((prev) => ({
      ...prev,
      streetAddress: suggestion.display_name,
      coordinates: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
    }))

    setSearchQuery(suggestion.display_name)
    setShowSuggestions(false)

    if (errors.location) {
      setErrors((prev) => ({ ...prev, location: "" }))
    }
  }

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
    return phoneRegex.test(phone.replace(/[\s\-$$$$]/g, ""))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.incidentType) {
      newErrors.incidentType = t("pleaseSelectIssueType")
    }

    if (!formData.streetAddress && !formData.coordinates) {
      newErrors.location = t("pleaseProvideLocation")
    }

    if (!formData.description.trim()) {
      newErrors.description = t("pleaseProvideDescription")
    }

    if (!formData.email && !formData.phone) {
      newErrors.contact = t("pleaseProvideContact")
    }

    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = t("pleaseEnterValidEmail")
    }

    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = t("pleaseEnterValidPhone")
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
    // Clear location error when either field is filled
    if ((field === "streetAddress" || field === "coordinates") && errors.location) {
      setErrors((prev) => ({ ...prev, location: "" }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setSubmitSuccess(true)

    // Reset form after success
    setTimeout(() => {
      setSubmitSuccess(false)
      setFormData({
        incidentType: "",
        streetAddress: "",
        coordinates: "",
        description: "",
        email: "",
        phone: "",
        photo: null,
      })
      setSearchQuery("")
    }, 3000)
  }

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-lg">
            <CardContent className="text-center py-12">
              <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t("reportSubmittedSuccessfully")}</h2>
              <p className="text-gray-600 mb-4">{t("thankYouMessage")}</p>
              <p className="text-sm text-gray-500">{t("redirectMessage")}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-between items-start mb-4">
              <div></div>
              <LanguageSelector currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
            </div>
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-blue-100 rounded-full">
                <AlertTriangle className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">{t("reportDrainageIssue")}</CardTitle>
            <CardDescription className="text-gray-600">{t("helpCommunity")}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Incident Type */}
              <div className="space-y-2">
                <Label htmlFor="incident-type" className="text-sm font-semibold text-gray-700">
                  {t("typeOfIssueRequired")}
                </Label>
                <Select
                  value={formData.incidentType}
                  onValueChange={(value) => handleInputChange("incidentType", value)}
                >
                  <SelectTrigger id="incident-type" className={`w-full ${errors.incidentType ? "border-red-500" : ""}`}>
                    <SelectValue placeholder={t("selectOption")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clogged-drain">{t("cloggedDrain")}</SelectItem>
                    <SelectItem value="overflowing-manhole">{t("overflowingManhole")}</SelectItem>
                    <SelectItem value="missing-manhole-cover">{t("missingManholeCover")}</SelectItem>
                    <SelectItem value="foul-odor-pollution">{t("foulOdorPollution")}</SelectItem>
                    <SelectItem value="damaged-grate">{t("damagedGrate")}</SelectItem>
                    <SelectItem value="other">{t("other")}</SelectItem>
                  </SelectContent>
                </Select>
                {errors.incidentType && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.incidentType}
                  </p>
                )}
              </div>

              {/* Location with Search */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700">{t("locationInformation")}</Label>

                {/* Location Search */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">{t("searchLocation")}</Label>
                  <div className="relative">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder={t("searchLocation")}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4"
                      />
                      {isSearching && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                        </div>
                      )}
                    </div>

                    {/* Suggestions Dropdown */}
                    {showSuggestions && suggestions.length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                        <div className="p-2 text-xs font-medium text-gray-500 border-b">{t("locationSuggestions")}</div>
                        {suggestions.map((suggestion) => (
                          <button
                            key={suggestion.place_id}
                            type="button"
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm border-b border-gray-100 last:border-b-0"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            <div className="flex items-start gap-2">
                              <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-900 line-clamp-2">{suggestion.display_name}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="street-address" className="text-xs text-gray-600">
                      {t("streetAddress")}
                    </Label>
                    <Input
                      id="street-address"
                      placeholder={t("streetAddressPlaceholder")}
                      className={`w-full ${errors.location ? "border-red-500" : ""}`}
                      value={formData.streetAddress}
                      onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="coordinates" className="text-xs text-gray-600">
                      {t("coordinates")}
                    </Label>
                    <Input
                      id="coordinates"
                      placeholder={t("coordinatesPlaceholder")}
                      className={`w-full ${errors.location ? "border-red-500" : ""}`}
                      value={formData.coordinates}
                      onChange={(e) => handleInputChange("coordinates", e.target.value)}
                    />
                  </div>
                </div>
                {errors.location && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.location}
                  </p>
                )}
                <p className="text-xs text-gray-500">{t("locationHelp")}</p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-semibold text-gray-700">
                  {t("detailedDescription")}
                </Label>
                <Textarea
                  id="description"
                  placeholder={t("descriptionPlaceholder")}
                  className={`min-h-[120px] resize-none ${errors.description ? "border-red-500" : ""}`}
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                />
                {errors.description && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Photo Upload */}
              <div className="space-y-2">
                <Label htmlFor="photo-upload" className="text-sm font-semibold text-gray-700">
                  {t("uploadPhoto")}
                </Label>
                <div className="relative">
                  <Input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    onChange={(e) => setFormData((prev) => ({ ...prev, photo: e.target.files?.[0] || null }))}
                  />
                  <Upload className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700">{t("contactInfo")}</Label>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs text-gray-600">
                      {t("email")}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={t("emailPlaceholder")}
                      className={`w-full ${errors.email ? "border-red-500" : ""}`}
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                    {errors.email && (
                      <p className="text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs text-gray-600">
                      {t("phoneNumber")}
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder={t("phonePlaceholder")}
                      className={`w-full ${errors.phone ? "border-red-500" : ""}`}
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                    {errors.phone && (
                      <p className="text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
                {errors.contact && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.contact}
                  </p>
                )}
                <p className="text-xs text-gray-500">{t("contactHelp")}</p>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 text-base disabled:opacity-50"
                >
                  {isSubmitting ? t("submittingReport") : t("submitReport")}
                </Button>
              </div>
            </form>

            {/* Footer Note */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">{t("footerMessage")}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
