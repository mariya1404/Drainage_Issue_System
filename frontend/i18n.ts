import i18n from "i18next"
import { initReactI18next } from "react-i18next"

// Translation resources
const resources = {
  en: {
    translation: {
      // Header
      reportDrainageIssue: "Report Drainage Issue",
      helpCommunity: "Help us keep our community safe by reporting drainage-related problems in your area",

      // Form Fields
      typeOfIssue: "Type of Issue",
      typeOfIssueRequired: "Type of Issue *",
      selectOption: "Select an option",
      cloggedDrain: "Clogged Drain",
      overflowingManhole: "Overflowing Manhole",
      missingManholeCover: "Missing Manhole Cover",
      foulOdorPollution: "Foul Odor/Pollution",
      damagedGrate: "Damaged Grate",
      other: "Other",

      // Location
      locationInformation: "Location Information *",
      selectLocationOnMap: "Select Location on Map",
      useCurrent: "Use Current",
      locating: "Locating...",
      clickMapPin: "Click on the map to pin the exact location of the drainage issue",
      streetAddress: "Street Address",
      streetAddressPlaceholder: "123 Main Street, City, State",
      coordinates: "Latitude, Longitude",
      coordinatesPlaceholder: "40.7128, -74.0060",
      locationHelp: "You can provide an address, coordinates, or select location on the map above.",

      // Description
      detailedDescription: "Detailed Description *",
      descriptionPlaceholder:
        "Provide details about the issue, e.g., extent of flooding, specific odor, size of opening...",

      // Photo Upload
      uploadPhoto: "Upload Photo (Optional)",

      // Contact Information
      contactInfo: "Your Contact Info *",
      email: "Email",
      emailPlaceholder: "your.email@example.com",
      phoneNumber: "Phone Number",
      phonePlaceholder: "(555) 123-4567",
      contactHelp: "Provide at least one contact method for updates on your report.",

      // Buttons
      submitReport: "Submit Report",
      submittingReport: "Submitting Report...",

      // Validation Messages
      pleaseSelectIssueType: "Please select the type of issue",
      pleaseProvideLocation: "Please provide a location (address, coordinates, or select on map)",
      pleaseProvideDescription: "Please provide a detailed description",
      pleaseProvideContact: "Please provide either email or phone number for contact",
      pleaseEnterValidEmail: "Please enter a valid email address",
      pleaseEnterValidPhone: "Please enter a valid phone number",

      // Success Page
      reportSubmittedSuccessfully: "Report Submitted Successfully!",
      thankYouMessage:
        "Thank you for reporting the drainage issue. We have received your report and will investigate it promptly.",
      redirectMessage: "You will be redirected to submit another report shortly...",

      // Footer
      footerMessage:
        "Your report helps us prioritize maintenance and keep our community safe. Thank you for your contribution.",
    },
  },
  hi: {
    translation: {
      // Header
      reportDrainageIssue: "जल निकासी समस्या की रिपोर्ट करें",
      helpCommunity: "अपने क्षेत्र में जल निकासी संबंधी समस्याओं की रिपोर्ट करके हमारे समुदाय को सुरक्षित रखने में हमारी सहायता करें",

      // Form Fields
      typeOfIssue: "समस्या का प्रकार",
      typeOfIssueRequired: "समस्या का प्रकार *",
      selectOption: "एक विकल्प चुनें",
      cloggedDrain: "बंद नाली",
      overflowingManhole: "बहता हुआ मैनहोल",
      missingManholeCover: "गुम मैनहोल कवर",
      foulOdorPollution: "दुर्गंध/प्रदूषण",
      damagedGrate: "क्षतिग्रस्त जाली",
      other: "अन्य",

      // Location
      locationInformation: "स्थान की जानकारी *",
      selectLocationOnMap: "मानचित्र पर स्थान चुनें",
      useCurrent: "वर्तमान उपयोग करें",
      locating: "स्थान खोजा जा रहा है...",
      clickMapPin: "जल निकासी समस्या के सटीक स्थान को पिन करने के लिए मानचित्र पर क्लिक करें",
      streetAddress: "सड़क का पता",
      streetAddressPlaceholder: "123 मुख्य सड़क, शहर, राज्य",
      coordinates: "अक्षांश, देशांतर",
      coordinatesPlaceholder: "40.7128, -74.0060",
      locationHelp: "आप पता, निर्देशांक प्रदान कर सकते हैं, या ऊपर मानचित्र पर स्थान चुन सकते हैं।",

      // Description
      detailedDescription: "विस्तृत विवरण *",
      descriptionPlaceholder: "समस्या के बारे में विवरण प्रदान करें, जैसे बाढ़ की सीमा, विशिष्ट गंध, छेद का आकार...",

      // Photo Upload
      uploadPhoto: "फोटो अपलोड करें (वैकल्पिक)",

      // Contact Information
      contactInfo: "आपकी संपर्क जानकारी *",
      email: "ईमेल",
      emailPlaceholder: "your.email@example.com",
      phoneNumber: "फोन नंबर",
      phonePlaceholder: "(555) 123-4567",
      contactHelp: "अपनी रिपोर्ट पर अपडेट के लिए कम से कम एक संपर्क विधि प्रदान करें।",

      // Buttons
      submitReport: "रिपोर्ट जमा करें",
      submittingReport: "रिपोर्ट जमा की जा रही है...",

      // Validation Messages
      pleaseSelectIssueType: "कृपया समस्या का प्रकार चुनें",
      pleaseProvideLocation: "कृपया स्थान प्रदान करें (पता, निर्देशांक, या मानचित्र पर चुनें)",
      pleaseProvideDescription: "कृपया विस्तृत विवरण प्रदान करें",
      pleaseProvideContact: "कृपया संपर्क के लिए ईमेल या फोन नंबर प्रदान करें",
      pleaseEnterValidEmail: "कृपया एक वैध ईमेल पता दर्ज करें",
      pleaseEnterValidPhone: "कृपया एक वैध फोन नंबर दर्ज करें",

      // Success Page
      reportSubmittedSuccessfully: "रिपोर्ट सफलतापूर्वक जमा की गई!",
      thankYouMessage: "जल निकासी समस्या की रिपोर्ट करने के लिए धन्यवाद। हमें आपकी रिपोर्ट मिल गई है और हम इसकी तुरंत जांच करेंगे।",
      redirectMessage: "आपको जल्द ही दूसरी रिपोर्ट जमा करने के लिए रीडायरेक्ट किया जाएगा...",

      // Footer
      footerMessage:
        "आपकी रिपोर्ट हमें रखरखाव को प्राथमिकता देने और हमारे समुदाय को सुरक्षित रखने में मदद करती है। आपके योगदान के लिए धन्यवाद।",
    },
  },
  ta: {
    translation: {
      // Header
      reportDrainageIssue: "வடிகால் பிரச்சினையை புகாரளிக்கவும்",
      helpCommunity:
        "உங்கள் பகுதியில் வடிகால் தொடர்பான பிரச்சினைகளை புகாரளிப்பதன் மூலம் எங்கள் சமூகத்தை பாதுகாப்பாக வைத்திருக்க எங்களுக்கு உதவுங்கள்",

      // Form Fields
      typeOfIssue: "பிரச்சினையின் வகை",
      typeOfIssueRequired: "பிரச்சினையின் வகை *",
      selectOption: "ஒரு விருப்பத்தை தேர்ந்தெடுக்கவும்",
      cloggedDrain: "அடைக்கப்பட்ட வடிகால்",
      overflowingManhole: "நிரம்பி வழியும் மேன்ஹோல்",
      missingManholeCover: "காணாமல் போன மேன்ஹோல் கவர்",
      foulOdorPollution: "துர்நாற்றம்/மாசுபாடு",
      damagedGrate: "சேதமடைந்த கிரேட்",
      other: "மற்றவை",

      // Location
      locationInformation: "இடத் தகவல் *",
      selectLocationOnMap: "வரைபடத்தில் இடத்தை தேர்ந்தெடுக்கவும்",
      useCurrent: "தற்போதையதை பயன்படுத்து",
      locating: "இடம் கண்டறியப்படுகிறது...",
      clickMapPin: "வடிகால் பிரச்சினையின் சரியான இடத்தை பின் செய்ய வரைபடத்தில் கிளிக் செய்யவும்",
      streetAddress: "தெரு முகவரி",
      streetAddressPlaceholder: "123 முக்கிய தெரு, நகரம், மாநிலம்",
      coordinates: "அட்சரேகை, தீர்க்கரேகை",
      coordinatesPlaceholder: "40.7128, -74.0060",
      locationHelp: "நீங்கள் முகவரி, ஆயத்தொலைவுகளை வழங்கலாம், அல்லது மேலே உள்ள வரைபடத்தில் இடத்தை தேர்ந்தெடுக்கலாம்।",

      // Description
      detailedDescription: "விரிவான விளக்கம் *",
      descriptionPlaceholder: "பிரச்சினை பற்றிய விவரங்களை வழங்கவும், எ.கா., வெள்ளத்தின் அளவு, குறிப்பிட்ட நாற்றம், திறப்பின் அளவு...",

      // Photo Upload
      uploadPhoto: "புகைப்படம் பதிவேற்றவும் (விருப்பமானது)",

      // Contact Information
      contactInfo: "உங்கள் தொடர்பு தகவல் *",
      email: "மின்னஞ்சல்",
      emailPlaceholder: "your.email@example.com",
      phoneNumber: "தொலைபேசி எண்",
      phonePlaceholder: "(555) 123-4567",
      contactHelp: "உங்கள் புகாரில் புதுப்பிப்புகளுக்கு குறைந்தபட்சம் ஒரு தொடர்பு முறையை வழங்கவும்.",

      // Buttons
      submitReport: "புகாரை சமர்ப்பிக்கவும்",
      submittingReport: "புகார் சமர்ப்பிக்கப்படுகிறது...",

      // Validation Messages
      pleaseSelectIssueType: "தயவுசெய்து பிரச்சினையின் வகையை தேர்ந்தெடுக்கவும்",
      pleaseProvideLocation: "தயவுசெய்து இடத்தை வழங்கவும் (முகவரி, ஆயத்தொலைவுகள், அல்லது வரைபடத்தில் தேர்ந்தெடுக்கவும்)",
      pleaseProvideDescription: "தயவுசெய்து விரிவான விளக்கம் வழங்கவும்",
      pleaseProvideContact: "தயவுசெய்து தொடர்புக்கு மின்னஞ்சல் அல்லது தொலைபேசி எண்ணை வழங்கவும்",
      pleaseEnterValidEmail: "தயவுசெய்து சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்",
      pleaseEnterValidPhone: "தயவுசெய்து சரியான தொலைபேசி எண்ணை உள்ளிடவும்",

      // Success Page
      reportSubmittedSuccessfully: "புகார் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
      thankYouMessage: "வடிகால் பிரச்சினையை புகாரளித்ததற்கு நன்றி. உங்கள் புகாரை நாங்கள் பெற்றுள்ளோம் மற்றும் உடனடியாக விசாரிப்போம்.",
      redirectMessage: "மற்றொரு புகாரை சமர்ப்பிக்க நீங்கள் விரைவில் திருப்பி விடப்படுவீர்கள்...",

      // Footer
      footerMessage:
        "உங்கள் புகார் பராமரிப்புக்கு முன்னுரிமை அளிக்கவும் எங்கள் சமூகத்தை பாதுகாப்பாக வைத்திருக்கவும் எங்களுக்கு உதவுகிறது. உங்கள் பங்களிப்புக்கு நன்றி.",
    },
  },
  ml: {
    translation: {
      // Header
      reportDrainageIssue: "ഡ്രെയിനേജ് പ്രശ്നം റിപ്പോർട്ട് ചെയ്യുക",
      helpCommunity:
        "നിങ്ങളുടെ പ്രദേശത്തെ ഡ്രെയിനേജ് സംബന്ധമായ പ്രശ്നങ്ങൾ റിപ്പോർട്ട് ചെയ്തുകൊണ്ട് ഞങ്ങളുടെ കമ്മ്യൂണിറ്റിയെ സുരക്ഷിതമായി നിലനിർത്താൻ ഞങ്ങളെ സഹായിക്കുക",

      // Form Fields
      typeOfIssue: "പ്രശ്നത്തിന്റെ തരം",
      typeOfIssueRequired: "പ്രശ്നത്തിന്റെ തരം *",
      selectOption: "ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക",
      cloggedDrain: "അടഞ്ഞ ഡ്രെയിൻ",
      overflowingManhole: "കവിഞ്ഞൊഴുകുന്ന മാൻഹോൾ",
      missingManholeCover: "നഷ്ടപ്പെട്ട മാൻഹോൾ കവർ",
      foulOdorPollution: "ദുർഗന്ധം/മലിനീകരണം",
      damagedGrate: "കേടായ ഗ്രേറ്റ്",
      other: "മറ്റുള്ളവ",

      // Location
      locationInformation: "സ്ഥാന വിവരങ്ങൾ *",
      selectLocationOnMap: "മാപ്പിൽ സ്ഥാനം തിരഞ്ഞെടുക്കുക",
      useCurrent: "നിലവിലുള്ളത് ഉപയോഗിക്കുക",
      locating: "സ്ഥാനം കണ്ടെത്തുന്നു...",
      clickMapPin: "ഡ്രെയിനേജ് പ്രശ്നത്തിന്റെ കൃത്യമായ സ്ഥാനം പിൻ ചെയ്യാൻ മാപ്പിൽ ക്ലിക്ക് ചെയ്യുക",
      streetAddress: "തെരുവ് വിലാസം",
      streetAddressPlaceholder: "123 പ്രധാന തെരുവ്, നഗരം, സംസ്ഥാനം",
      coordinates: "അക്ഷാംശം, രേഖാംശം",
      coordinatesPlaceholder: "40.7128, -74.0060",
      locationHelp: "നിങ്ങൾക്ക് വിലാസം, കോർഡിനേറ്റുകൾ നൽകാം, അല്ലെങ്കിൽ മുകളിലുള്ള മാപ്പിൽ സ്ഥാനം തിരഞ്ഞെടുക്കാം.",

      // Description
      detailedDescription: "വിശദമായ വിവരണം *",
      descriptionPlaceholder:
        "പ്രശ്നത്തെക്കുറിച്ചുള്ള വിശദാംശങ്ങൾ നൽകുക, ഉദാ., വെള്ളപ്പൊക്കത്തിന്റെ വ്യാപ്തി, പ്രത്യേക ഗന്ധം, തുറസ്സിന്റെ വലുപ്പം...",

      // Photo Upload
      uploadPhoto: "ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക (ഓപ്ഷണൽ)",

      // Contact Information
      contactInfo: "നിങ്ങളുടെ കോൺടാക്റ്റ് വിവരങ്ങൾ *",
      email: "ഇമെയിൽ",
      emailPlaceholder: "your.email@example.com",
      phoneNumber: "ഫോൺ നമ്പർ",
      phonePlaceholder: "(555) 123-4567",
      contactHelp: "നിങ്ങളുടെ റിപ്പോർട്ടിലെ അപ്‌ഡേറ്റുകൾക്കായി കുറഞ്ഞത് ഒരു കോൺടാക്റ്റ് രീതി നൽകുക.",

      // Buttons
      submitReport: "റിപ്പോർട്ട് സമർപ്പിക്കുക",
      submittingReport: "റിപ്പോർട്ട് സമർപ്പിക്കുന്നു...",

      // Validation Messages
      pleaseSelectIssueType: "ദയവായി പ്രശ്നത്തിന്റെ തരം തിരഞ്ഞെടുക്കുക",
      pleaseProvideLocation: "ദയവായി സ്ഥാനം നൽകുക (വിലാസം, കോർഡിനേറ്റുകൾ, അല്ലെങ്കിൽ മാപ്പിൽ തിരഞ്ഞെടുക്കുക)",
      pleaseProvideDescription: "ദയവായി വിശദമായ വിവരണം നൽകുക",
      pleaseProvideContact: "ദയവായി കോൺടാക്റ്റിനായി ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ നമ്പർ നൽകുക",
      pleaseEnterValidEmail: "ദയവായി സാധുവായ ഇമെയിൽ വിലാസം നൽകുക",
      pleaseEnterValidPhone: "ദയവായി സാധുവായ ഫോൺ നമ്പർ നൽകുക",

      // Success Page
      reportSubmittedSuccessfully: "റിപ്പോർട്ട് വിജയകരമായി സമർപ്പിച്ചു!",
      thankYouMessage: "ഡ്രെയിനേജ് പ്രശ്നം റിപ്പോർട്ട് ചെയ്തതിന് നന്ദി. ഞങ്ങൾക്ക് നിങ്ങളുടെ റിപ്പോർട്ട് ലഭിച്ചു, ഞങ്ങൾ അത് ഉടനടി അന്വേഷിക്കും.",
      redirectMessage: "മറ്റൊരു റിപ്പോർട്ട് സമർപ്പിക്കാൻ നിങ്ങളെ ഉടൻ റീഡയറക്ട് ചെയ്യും...",

      // Footer
      footerMessage:
        "നിങ്ങളുടെ റിപ്പോർട്ട് പരിപാലനത്തിന് മുൻഗണന നൽകാനും ഞങ്ങളുടെ കമ്മ്യൂണിറ്റിയെ സുരക്ഷിതമായി നിലനിർത്താനും ഞങ്ങളെ സഹായിക്കുന്നു. നിങ്ങളുടെ സംഭാവനയ്ക്ക് നന്ദി.",
    },
  },
}

// Initialize i18n
if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  })
}

export default i18n
