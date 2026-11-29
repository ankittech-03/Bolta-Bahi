import { JobCard, JobStatus, LanguageCode, TradePreset } from "./types";
import { formatINR, formatShortDate } from "./utils/format";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  speechLocale: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English", speechLocale: "en-IN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", speechLocale: "hi-IN" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", speechLocale: "ta-IN" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी", speechLocale: "mr-IN" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা", speechLocale: "bn-IN" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", speechLocale: "te-IN" },
];

export interface Strings {
  brandName: string;
  greeting: string;
  shopSubtitle: string;
  tapToSpeak: string;
  tapToSpeakHint: string;
  todaysJobs: string;
  pendingPayments: string;
  readyForPickup: string;
  recentJobCards: string;
  viewAll: string;
  navHome: string;
  navJobs: string;
  navCustomers: string;
  navMore: string;
  speakNaturally: string;
  listeningText: string;
  tapMicToStart: string;
  tapMicToStop: string;
  simulatedBanner: string;
  transcribedMessage: string;
  typedFallbackLabel: string;
  typedFallbackPlaceholder: string;
  trySampleVoice: string;
  createJobCard: string;
  creatingJobCard: string;
  customerDetails: string;
  serviceDetails: string;
  totalCost: string;
  advancePaid: string;
  balanceDue: string;
  deliveryDate: string;
  statusLabel: string;
  statusInProgress: string;
  statusReady: string;
  statusDelivered: string;
  sendWhatsApp: string;
  markReady: string;
  recordPayment: string;
  searchJobsPlaceholder: string;
  searchCustomersPlaceholder: string;
  filterAll: string;
  filterInProgress: string;
  filterReady: string;
  filterPendingPayment: string;
  totalJobsLabel: string;
  pendingBalanceLabel: string;
  callCustomer: string;
  whatsappCustomer: string;
  customerHistory: string;
  noJobsFound: string;
  noCustomersFound: string;
  moreTitle: string;
  shopProfileTitle: string;
  languageTitle: string;
  voiceTipsTitle: string;
  resetDemoData: string;
  backLabel: string;
  editLabel: string;
  saveChanges: string;
  cancelLabel: string;
  paymentModalTitle: string;
  amountToRecord: string;
  fullBalanceBtn: string;
  confirmPayment: string;
  whatsappModalTitle: string;
  copyMessage: string;
  copied: string;
  openWhatsApp: string;
  estimatedPriceNote: string;
  paidInFull: string;
  dueLabel: string;
  helpTipsBtn: string;
  voiceHelpModalTitle: string;
  voiceHelpSubtitle: string;
  tapPhraseToUse: string;
  tradeAll: string;
  tradeMobile: string;
  tradeTailor: string;
  tradeMechanic: string;
  tradeCobbler: string;
  tradeScrap: string;
  readAloud: string;
  speakingLabel: string;
  receiptQrBtn: string;
  receiptTitle: string;
  scanToPayUpi: string;
  printReceipt: string;
  upiIdLabel: string;
  shopNameLabel: string;
  dailyCashBtn: string;
  dailyCashTitle: string;
  billedToday: string;
  collectedToday: string;
  pendingTotalLabel: string;
  exportCsvBtn: string;
  copySummaryBtn: string;
  byTradeLabel: string;
  quickDraftNotice: string;
}

export const TRANSLATIONS: Record<LanguageCode, Strings> = {
  en: {
    brandName: "Bolta Bahi",
    greeting: "Namaste, Anil",
    shopSubtitle: "Anil Repair & Services · Main Market",
    tapToSpeak: "Tap to Speak",
    tapToSpeakHint: "Speak customer name, work, advance & delivery day",
    todaysJobs: "Today's Jobs",
    pendingPayments: "Pending Payments",
    readyForPickup: "Ready for Pickup",
    recentJobCards: "Recent Job Cards",
    viewAll: "View all",
    navHome: "Home",
    navJobs: "Jobs",
    navCustomers: "Customers",
    navMore: "More",
    speakNaturally: "Speak naturally in your language",
    listeningText: "Listening... Tap microphone when done",
    tapMicToStart: "Tap the microphone to record a job",
    tapMicToStop: "Tap to stop recording",
    simulatedBanner: "Simulated voice transcription active for this browser",
    transcribedMessage: "Voice Message",
    typedFallbackLabel: "Or type / edit your job note",
    typedFallbackPlaceholder: "e.g. Add job for Ramesh, screen repair, 500 rupees",
    trySampleVoice: "Tap a sample phrase",
    createJobCard: "Create Job Card",
    creatingJobCard: "Creating Job Card...",
    customerDetails: "Customer",
    serviceDetails: "Item & Service",
    totalCost: "Total Cost",
    advancePaid: "Advance",
    balanceDue: "Balance Due",
    deliveryDate: "Delivery Date",
    statusLabel: "Job Status",
    statusInProgress: "In Progress",
    statusReady: "Ready",
    statusDelivered: "Delivered",
    sendWhatsApp: "Send WhatsApp Update",
    markReady: "Mark Ready",
    recordPayment: "Record Payment",
    searchJobsPlaceholder: "Search customer, phone, or repair item...",
    searchCustomersPlaceholder: "Search customer name or phone...",
    filterAll: "All",
    filterInProgress: "In Progress",
    filterReady: "Ready",
    filterPendingPayment: "Pending Payment",
    totalJobsLabel: "Total Jobs",
    pendingBalanceLabel: "Pending",
    callCustomer: "Call",
    whatsappCustomer: "WhatsApp",
    customerHistory: "Job History",
    noJobsFound: "No matching job cards found.",
    noCustomersFound: "No customers found.",
    moreTitle: "Shop & Settings",
    shopProfileTitle: "Shop Details",
    languageTitle: "App Language",
    voiceTipsTitle: "Sample Voice Commands",
    resetDemoData: "Reset Demo Data",
    backLabel: "Back",
    editLabel: "Edit",
    saveChanges: "Save Changes",
    cancelLabel: "Cancel",
    paymentModalTitle: "Record Payment",
    amountToRecord: "Amount received (₹)",
    fullBalanceBtn: "Full Balance",
    confirmPayment: "Save Payment",
    whatsappModalTitle: "WhatsApp Update Preview",
    copyMessage: "Copy Message",
    copied: "Copied",
    openWhatsApp: "Open in WhatsApp",
    estimatedPriceNote: "Total price was estimated from your voice note. You can tap Edit to update it.",
    paidInFull: "Paid in full",
    dueLabel: "Due",
    helpTipsBtn: "Help & Tips",
    voiceHelpModalTitle: "What you can say",
    voiceHelpSubtitle: "Speak naturally like you talk to a helper. Tap any example below to try it:",
    tapPhraseToUse: "Tap to try this phrase",
    tradeAll: "All Trades",
    tradeMobile: "Mobile Repair",
    tradeTailor: "Tailor",
    tradeMechanic: "Mechanic",
    tradeCobbler: "Cobbler",
    tradeScrap: "Scrap Dealer",
    readAloud: "Read Aloud",
    speakingLabel: "Speaking...",
    receiptQrBtn: "Receipt & UPI QR",
    receiptTitle: "Digital Job Receipt",
    scanToPayUpi: "Scan with any UPI app to pay balance",
    printReceipt: "Print Receipt",
    upiIdLabel: "Shop UPI ID",
    shopNameLabel: "Shop Name",
    dailyCashBtn: "Daily Cash Report",
    dailyCashTitle: "Today's Cash & Ledger Summary",
    billedToday: "Billed Today",
    collectedToday: "Advance / Collected",
    pendingTotalLabel: "Total Pending",
    exportCsvBtn: "Export CSV Report",
    copySummaryBtn: "Copy Summary",
    byTradeLabel: "Jobs by Trade",
    quickDraftNotice: "Flash AI took over 4 seconds, so a quick draft was created from your voice note. Tap Edit to adjust any field.",
  },
  hi: {
    brandName: "बोलता बही",
    greeting: "नमस्ते, अनिल",
    shopSubtitle: "अनिल रिपेयर एंड सर्विसेस · मेन मार्केट",
    tapToSpeak: "बोलने के लिए दबाएँ",
    tapToSpeakHint: "ग्राहक का नाम, काम, एडवांस और डिलीवरी दिन बोलें",
    todaysJobs: "आज के काम",
    pendingPayments: "बकाया राशि",
    readyForPickup: "तैयार काम",
    recentJobCards: "हाल के जॉब कार्ड",
    viewAll: "सभी देखें",
    navHome: "होम",
    navJobs: "काम",
    navCustomers: "ग्राहक",
    navMore: "अधिक",
    speakNaturally: "अपनी भाषा में सहजता से बोलें",
    listeningText: "सुन रहा हूँ... पूरा होने पर माइक दबाएँ",
    tapMicToStart: "नया काम दर्ज करने के लिए माइक दबाएँ",
    tapMicToStop: "रोकने के लिए दबाएँ",
    simulatedBanner: "डेमो के लिए सिम्युलेटेड आवाज़ उपयोग की गई",
    transcribedMessage: "आवाज़ का संदेश",
    typedFallbackLabel: "या यहाँ लिखें / सुधारें",
    typedFallbackPlaceholder: "जैसे: रमेश, रेडमी स्क्रीन रिपेयर, ₹800 एडवांस, शुक्रवार को तैयार",
    trySampleVoice: "उदाहरण बोलकर देखें",
    createJobCard: "जॉब कार्ड बनाएँ",
    creatingJobCard: "जॉब कार्ड बन रहा है...",
    customerDetails: "ग्राहक",
    serviceDetails: "सामान और काम",
    totalCost: "कुल खर्च",
    advancePaid: "एडवांस",
    balanceDue: "बकाया",
    deliveryDate: "डिलीवरी तारीख",
    statusLabel: "काम की स्थिति",
    statusInProgress: "काम जारी",
    statusReady: "तैयार",
    statusDelivered: "सौंपा गया",
    sendWhatsApp: "व्हाट्सएप अपडेट भेजें",
    markReady: "तैयार चिह्नित करें",
    recordPayment: "भुगतान दर्ज करें",
    searchJobsPlaceholder: "नाम, फ़ोन या काम खोजें...",
    searchCustomersPlaceholder: "ग्राहक का नाम या फ़ोन खोजें...",
    filterAll: "सभी",
    filterInProgress: "काम जारी",
    filterReady: "तैयार",
    filterPendingPayment: "बकाया",
    totalJobsLabel: "कुल काम",
    pendingBalanceLabel: "बकाया",
    callCustomer: "कॉल करें",
    whatsappCustomer: "व्हाट्सएप",
    customerHistory: "पिछले काम",
    noJobsFound: "कोई जॉब कार्ड नहीं मिला।",
    noCustomersFound: "कोई ग्राहक नहीं मिला।",
    moreTitle: "दुकान और सेटिंग्स",
    shopProfileTitle: "दुकान की जानकारी",
    languageTitle: "ऐप की भाषा",
    voiceTipsTitle: "बोलने के उदाहरण",
    resetDemoData: "डेमो डेटा रीसेट करें",
    backLabel: "वापस",
    editLabel: "बदलें",
    saveChanges: "सेव करें",
    cancelLabel: "रद्द करें",
    paymentModalTitle: "भुगतान दर्ज करें",
    amountToRecord: "प्राप्त राशि (₹)",
    fullBalanceBtn: "पूरा बकाया",
    confirmPayment: "भुगतान सेव करें",
    whatsappModalTitle: "व्हाट्सएप संदेश",
    copyMessage: "संदेश कॉपी करें",
    copied: "कॉपी हो गया",
    openWhatsApp: "व्हाट्सएप खोलें",
    estimatedPriceNote: "कुल कीमत अनुमान से भरी गई है। आप 'बदलें' दबाकर सही कीमत लिख सकते हैं।",
    paidInFull: "पूरा भुगतान",
    dueLabel: "बकाया",
    helpTipsBtn: "मदद और टिप्स",
    voiceHelpModalTitle: "आप क्या बोल सकते हैं",
    voiceHelpSubtitle: "अपनी रोज़मर्रा की भाषा में बोलें। आज़माने के लिए किसी भी उदाहरण पर दबाएँ:",
    tapPhraseToUse: "आज़माने के लिए दबाएँ",
    tradeAll: "सभी दुकानें",
    tradeMobile: "मोबाइल रिपेयर",
    tradeTailor: "दर्जी",
    tradeMechanic: "मैकेनिक",
    tradeCobbler: "मोची",
    tradeScrap: "कबाड़ व्यापारी",
    readAloud: "सुनें",
    speakingLabel: "बोल रहा है...",
    receiptQrBtn: "रसीद और UPI QR",
    receiptTitle: "डिजिटल रसीद",
    scanToPayUpi: "बकाया भुगतान के लिए किसी भी UPI ऐप से स्कैन करें",
    printReceipt: "रसीद प्रिंट करें",
    upiIdLabel: "दुकान की UPI ID",
    shopNameLabel: "दुकान का नाम",
    dailyCashBtn: "दैनिक कैश रिपोर्ट",
    dailyCashTitle: "आज का हिसाब और कैश रिपोर्ट",
    billedToday: "आज का कुल बिल",
    collectedToday: "एडवांस / जमा",
    pendingTotalLabel: "कुल बकाया",
    exportCsvBtn: "CSV रिपोर्ट डाउनलोड",
    copySummaryBtn: "सारांश कॉपी करें",
    byTradeLabel: "काम के अनुसार संख्या",
    quickDraftNotice: "AI को 4 सेकंड से अधिक समय लगा, इसलिए त्वरित ड्राफ्ट बनाया गया है। कृपया विवरण जांच लें।",
  },
  ta: {
    brandName: "போல்டா பஹி",
    greeting: "வணக்கம், அனில்",
    shopSubtitle: "அனில் ரிப்பேர் & சர்வீஸ் · மெயின் மார்க்கெட்",
    tapToSpeak: "பேச தட்டவும்",
    tapToSpeakHint: "வாடிக்கையாளர் பெயர், வேலை, முன்பணம் மற்றும் நாள் சொல்லவும்",
    todaysJobs: "இன்றைய வேலைகள்",
    pendingPayments: "வரவேண்டிய தொகை",
    readyForPickup: "தயாராக உள்ளவை",
    recentJobCards: "சமீபத்திய வேலை அட்டைகள்",
    viewAll: "அனைத்தும்",
    navHome: "முகப்பு",
    navJobs: "வேலைகள்",
    navCustomers: "வாடிக்கையாளர்",
    navMore: "மேலும்",
    speakNaturally: "உங்கள் மொழியில் இயல்பாகப் பேசுங்கள்",
    listeningText: "கேட்கிறது... முடிந்ததும் மைக்கைத் தட்டவும்",
    tapMicToStart: "பதிவு செய்ய மைக்ரோஃபோனைத் தட்டவும்",
    tapMicToStop: "நிறுத்த தட்டவும்",
    simulatedBanner: "இந்த உலாவியில் மாதிரி குரல் பதிவு பயன்படுத்தப்படுகிறது",
    transcribedMessage: "குரல் செய்தி",
    typedFallbackLabel: "அல்லது இங்கே தட்டச்சு செய்யவும்",
    typedFallbackPlaceholder: "எ.கா: ரமேஷ், ரெட்மி ஸ்கிரீன் ரிப்பேர், ₹800 முன்பணம், வெள்ளி தயார்",
    trySampleVoice: "மாதிரி வாக்கியம்",
    createJobCard: "வேலை அட்டை உருவாக்கு",
    creatingJobCard: "உருவாக்குகிறது...",
    customerDetails: "வாடிக்கையாளர்",
    serviceDetails: "பொருள் & வேலை",
    totalCost: "மொத்த தொகை",
    advancePaid: "முன்பணம்",
    balanceDue: "மீதி தொகை",
    deliveryDate: "தரும் தேதி",
    statusLabel: "வேலை நிலை",
    statusInProgress: "நடைபெறுகிறது",
    statusReady: "தயார்",
    statusDelivered: "வழங்கப்பட்டது",
    sendWhatsApp: "வாட்ஸ்அப் தகவல் அனுப்பு",
    markReady: "தயார் எனக் குறி",
    recordPayment: "பணம் பதிவு செய்",
    searchJobsPlaceholder: "பெயர், எண் அல்லது வேலை தேடுக...",
    searchCustomersPlaceholder: "வாடிக்கையாளர் பெயர் அல்லது எண்...",
    filterAll: "அனைத்தும்",
    filterInProgress: "நடைபெறுகிறது",
    filterReady: "தயார்",
    filterPendingPayment: "பாக்கி",
    totalJobsLabel: "மொத்த வேலைகள்",
    pendingBalanceLabel: "பாக்கி",
    callCustomer: "அழைக்க",
    whatsappCustomer: "வாட்ஸ்அப்",
    customerHistory: "வேலை வரலாறு",
    noJobsFound: "வேலை அட்டைகள் இல்லை.",
    noCustomersFound: "வாடிக்கையாளர்கள் இல்லை.",
    moreTitle: "கடை & அமைப்புகள்",
    shopProfileTitle: "கடை விவரம்",
    languageTitle: "மொழி",
    voiceTipsTitle: "பேசும் உதாரணங்கள்",
    resetDemoData: "மாதிரி தரவை மீட்டமை",
    backLabel: "பின்",
    editLabel: "திருத்து",
    saveChanges: "சேமி",
    cancelLabel: "ரத்து",
    paymentModalTitle: "பணம் பதிவு செய்",
    amountToRecord: "பெற்ற தொகை (₹)",
    fullBalanceBtn: "முழு பாக்கி",
    confirmPayment: "பணம் சேமி",
    whatsappModalTitle: "வாட்ஸ்அப் செய்தி",
    copyMessage: "நகலெடு",
    copied: "நகலெடுக்கப்பட்டது",
    openWhatsApp: "வாட்ஸ்அப் திற",
    estimatedPriceNote: "மொத்த விலை கணிக்கப்பட்டுள்ளது. திருத்தவும்.",
    paidInFull: "முழுவதும் செலுத்தப்பட்டது",
    dueLabel: "பாக்கி",
    helpTipsBtn: "உதவி & குறிப்புகள்",
    voiceHelpModalTitle: "நீங்கள் என்ன பேசலாம்",
    voiceHelpSubtitle: "இயல்பாகப் பேசுங்கள். முயற்சிக்க கீழே உள்ள வாக்கியத்தைத் தட்டவும்:",
    tapPhraseToUse: "முயற்சிக்க தட்டவும்",
    tradeAll: "அனைத்து கடைகள்",
    tradeMobile: "மொபைல் ரிப்பேர்",
    tradeTailor: "தையல்காரர்",
    tradeMechanic: "மெக்கானிக்",
    tradeCobbler: "செருப்பு தைப்பவர்",
    tradeScrap: "பழைய பொருள் கடை",
    readAloud: "ஒலியில் கேட்க",
    speakingLabel: "படிக்கிறது...",
    receiptQrBtn: "ரசீது & UPI QR",
    receiptTitle: "டிஜிட்டல் ரசீது",
    scanToPayUpi: "பாக்கி செலுத்த எந்த UPI செயலியிலும் ஸ்கேன் செய்யவும்",
    printReceipt: "ரசீது அச்சிடு",
    upiIdLabel: "கடை UPI ID",
    shopNameLabel: "கடை பெயர்",
    dailyCashBtn: "தினசரி பண அறிக்கை",
    dailyCashTitle: "இன்றைய கணக்கு சுருக்கம்",
    billedToday: "இன்றைய மொத்த பில்",
    collectedToday: "வசூலான தொகை",
    pendingTotalLabel: "மொத்த பாக்கி",
    exportCsvBtn: "CSV பதிவிறக்கம்",
    copySummaryBtn: "சுருக்கம் நகலெடு",
    byTradeLabel: "வேலை வகைகள்",
    quickDraftNotice: "AI 4 வினாடிகளுக்கு மேல் எடுத்ததால் உடனடி வரைவு உருவாக்கப்பட்டது. சரிபார்க்கவும்.",
  },
  mr: {
    brandName: "बोलता बही",
    greeting: "नमस्कार, अनिल",
    shopSubtitle: "अनिल रिपेअर अँड सर्व्हिसेस · मेन मार्केट",
    tapToSpeak: "बोलण्यासाठी दाबा",
    tapToSpeakHint: "ग्राहकाचे नाव, काम, ॲडव्हान्स आणि तारीख बोला",
    todaysJobs: "आजची कामे",
    pendingPayments: "येणे बाकी",
    readyForPickup: "तयार कामे",
    recentJobCards: "अलीकडील जॉब कार्ड्स",
    viewAll: "सर्व पहा",
    navHome: "होम",
    navJobs: "कामे",
    navCustomers: "ग्राहक",
    navMore: "अधिक",
    speakNaturally: "तुमच्या भाषेत सहज बोला",
    listeningText: "ऐकत आहे... झाल्यावर माइक दाबा",
    tapMicToStart: "नवीन काम नोंदवण्यासाठी माइक दाबा",
    tapMicToStop: "थांबवण्यासाठी दाबा",
    simulatedBanner: "डेमोसाठी नमुना आवाज वापरला जात आहे",
    transcribedMessage: "आवाजाचा संदेश",
    typedFallbackLabel: "किंवा येथे टाइप करा",
    typedFallbackPlaceholder: "उदा. रमेश, रेडमी स्क्रीन रिपेअर, ₹800 ॲडव्हान्स, शुक्रवारी तयार",
    trySampleVoice: "नमुना वाक्य वापरा",
    createJobCard: "जॉब कार्ड बनवा",
    creatingJobCard: "जॉब कार्ड तयार होत आहे...",
    customerDetails: "ग्राहक",
    serviceDetails: "वस्तू आणि काम",
    totalCost: "एकूण रक्कम",
    advancePaid: "ॲडव्हान्स",
    balanceDue: "बाकी रक्कम",
    deliveryDate: "देण्याची तारीख",
    statusLabel: "कामाची स्थिती",
    statusInProgress: "काम सुरू",
    statusReady: "तयार",
    statusDelivered: "दिले",
    sendWhatsApp: "व्हॉट्सॲप अपडेट पाठवा",
    markReady: "तयार करा",
    recordPayment: "पेमेंट नोंदवा",
    searchJobsPlaceholder: "नाव, फोन किंवा काम शोधा...",
    searchCustomersPlaceholder: "ग्राहकाचे नाव किंवा नंबर शोधा...",
    filterAll: "सर्व",
    filterInProgress: "सुरू",
    filterReady: "तयार",
    filterPendingPayment: "बाकी",
    totalJobsLabel: "एकूण कामे",
    pendingBalanceLabel: "बाकी",
    callCustomer: "कॉल करा",
    whatsappCustomer: "व्हॉट्सॲप",
    customerHistory: "मागील कामे",
    noJobsFound: "जॉब कार्ड सापडले नाही.",
    noCustomersFound: "ग्राहक सापडले नाहीत.",
    moreTitle: "दुकान आणि सेटिंग्ज",
    shopProfileTitle: "दुकानाची माहिती",
    languageTitle: "अ‍ॅपची भाषा",
    voiceTipsTitle: "बोलण्याचे नमुने",
    resetDemoData: "डेमो डेटा रीसेट करा",
    backLabel: "मागे",
    editLabel: "बदला",
    saveChanges: "जतन करा",
    cancelLabel: "रद्द करा",
    paymentModalTitle: "पेमेंट नोंदवा",
    amountToRecord: "मिळालेली रक्कम (₹)",
    fullBalanceBtn: "पूर्ण बाकी",
    confirmPayment: "पेमेंट जतन करा",
    whatsappModalTitle: "व्हॉट्सॲप संदेश",
    copyMessage: "संदेश कॉपी करा",
    copied: "कॉपी केले",
    openWhatsApp: "व्हॉट्सॲप उघडा",
    estimatedPriceNote: "एकूण रक्कम अंदाजे भरली आहे. आवश्यक असल्यास बदला.",
    paidInFull: "पूर्ण जमा",
    dueLabel: "बाकी",
    helpTipsBtn: "मदत आणि टिप्स",
    voiceHelpModalTitle: "तुम्ही काय बोलू शकता",
    voiceHelpSubtitle: "नेहमीच्या भाषेत बोला. वापरून पाहण्यासाठी खालील वाक्यावर दाबा:",
    tapPhraseToUse: "वापरण्यासाठी दाबा",
    tradeAll: "सर्व व्यवसाय",
    tradeMobile: "मोबाईल रिपेअर",
    tradeTailor: "शिंपी (टेलर)",
    tradeMechanic: "मेकॅनिक",
    tradeCobbler: "चर्मकार",
    tradeScrap: "भंगार व्यापारी",
    readAloud: "ऐका",
    speakingLabel: "बोलत आहे...",
    receiptQrBtn: "पावती आणि UPI QR",
    receiptTitle: "डिजिटल पावती",
    scanToPayUpi: "बाकी रक्कम भरण्यासाठी UPI ने स्कॅन करा",
    printReceipt: "पावती प्रिंट करा",
    upiIdLabel: "दुकानाचा UPI ID",
    shopNameLabel: "दुकानाचे नाव",
    dailyCashBtn: "दैनिक कॅश रिपोर्ट",
    dailyCashTitle: "आजचा हिशोब सारांश",
    billedToday: "आजचे एकूण बिल",
    collectedToday: "जमा झालेली रक्कम",
    pendingTotalLabel: "एकूण बाकी",
    exportCsvBtn: "CSV रिपोर्ट डाउनलोड",
    copySummaryBtn: "सारांश कॉपी करा",
    byTradeLabel: "कामाचे प्रकार",
    quickDraftNotice: "AI ला 4 सेकंदांपेक्षा जास्त वेळ लागल्याने त्वरित ड्राफ्ट बनवला आहे. तपशील तपासा.",
  },
  bn: {
    brandName: "বোলতা বহি",
    greeting: "নমস্কার, অনিল",
    shopSubtitle: "অনিল রিপেয়ার অ্যান্ড সার্ভিস · মেইন মার্কেট",
    tapToSpeak: "বলতে ট্যাপ করুন",
    tapToSpeakHint: "গ্রাহকের নাম, কাজ, অগ্রিম ও ডেলিভারি দিন বলুন",
    todaysJobs: "আজকের কাজ",
    pendingPayments: "বকেয়া টাকা",
    readyForPickup: "ডেলিভারির জন্য তৈরি",
    recentJobCards: "সাম্প্রতিক জব কার্ড",
    viewAll: "সব দেখুন",
    navHome: "হোম",
    navJobs: "কাজ",
    navCustomers: "গ্রাহক",
    navMore: "আরও",
    speakNaturally: "আপনার ভাষায় স্বাভাবিকভাবে বলুন",
    listeningText: "শুনছি... হয়ে গেলে মাইকে ট্যাপ করুন",
    tapMicToStart: "রেকর্ড করতে মাইক্রোফোনে ট্যাপ করুন",
    tapMicToStop: "থামাতে ট্যাপ করুন",
    simulatedBanner: "ডেমোর জন্য নমুনা ভয়েস ব্যবহার করা হচ্ছে",
    transcribedMessage: "ভয়েস বার্তা",
    typedFallbackLabel: "অথবা এখানে লিখুন",
    typedFallbackPlaceholder: "যেমন: রমেশ, রেডমি স্ক্রিন রিপেয়ার, ₹800 অগ্রিম, শুক্রবার রেডি",
    trySampleVoice: "নমুনা বাক্য",
    createJobCard: "জব কার্ড তৈরি করুন",
    creatingJobCard: "তৈরি হচ্ছে...",
    customerDetails: "গ্রাহক",
    serviceDetails: "কাজ ও বিবরণ",
    totalCost: "মোট খরচ",
    advancePaid: "অগ্রিম",
    balanceDue: "বাকি টাকা",
    deliveryDate: "ডেলিভারির তারিখ",
    statusLabel: "কাজের অবস্থা",
    statusInProgress: "কাজ চলছে",
    statusReady: "তৈরি",
    statusDelivered: "হস্তান্তরিত",
    sendWhatsApp: "হোয়াটসঅ্যাপ আপডেট পাঠান",
    markReady: "তৈরি চিহ্নিত করুন",
    recordPayment: "পেমেন্ট লিখুন",
    searchJobsPlaceholder: "নাম, ফোন বা কাজ খুঁজুন...",
    searchCustomersPlaceholder: "গ্রাহকের নাম বা ফোন খুঁজুন...",
    filterAll: "সব",
    filterInProgress: "চলছে",
    filterReady: "তৈরি",
    filterPendingPayment: "বকেয়া",
    totalJobsLabel: "মোট কাজ",
    pendingBalanceLabel: "বাকি",
    callCustomer: "কল করুন",
    whatsappCustomer: "হোয়াটসঅ্যাপ",
    customerHistory: "কাজের ইতিহাস",
    noJobsFound: "কোনো জব কার্ড পাওয়া যায়নি।",
    noCustomersFound: "কোনো গ্রাহক পাওয়া যায়নি।",
    moreTitle: "দোকান ও সেটিংস",
    shopProfileTitle: "দোকানের তথ্য",
    languageTitle: "অ্যাপের ভাষা",
    voiceTipsTitle: "ভয়েস উদাহরণ",
    resetDemoData: "ডেমো ডেটা রিসেট",
    backLabel: "ফিরে যান",
    editLabel: "সম্পাদনা",
    saveChanges: "সেভ করুন",
    cancelLabel: "বাতিল",
    paymentModalTitle: "পেমেন্ট লিখুন",
    amountToRecord: "প্রাপ্ত টাকা (₹)",
    fullBalanceBtn: "পুরো বাকি",
    confirmPayment: "পেমেন্ট সেভ করুন",
    whatsappModalTitle: "হোয়াটসঅ্যাপ বার্তা",
    copyMessage: "বার্তা কপি করুন",
    copied: "কপি হয়েছে",
    openWhatsApp: "হোয়াটসঅ্যাপ খুলুন",
    estimatedPriceNote: "মোট দাম আনুমানিক ধরা হয়েছে। প্রয়োজনে বদলে নিন।",
    paidInFull: "সম্পূর্ণ পরিশোধ",
    dueLabel: "বাকি",
    helpTipsBtn: "সাহায্য ও টিপস",
    voiceHelpModalTitle: "আপনি যা বলতে পারেন",
    voiceHelpSubtitle: "স্বাভাবিকভাবে কথা বলুন। পরীক্ষা করতে যেকোনো উদাহরণে ট্যাপ করুন:",
    tapPhraseToUse: "ব্যবহার করতে ট্যাপ করুন",
    tradeAll: "সব ব্যবসা",
    tradeMobile: "মোবাইল রিপেয়ার",
    tradeTailor: "দর্জি",
    tradeMechanic: "মেকানিক",
    tradeCobbler: "মুচি",
    tradeScrap: "ভাঙারি ব্যবসায়ী",
    readAloud: "শুনুন",
    speakingLabel: "বলছে...",
    receiptQrBtn: "রসিদ ও UPI QR",
    receiptTitle: "ডিজিটাল রসিদ",
    scanToPayUpi: "বাকি টাকা দিতে যেকোনো UPI অ্যাপ দিয়ে স্ক্যান করুন",
    printReceipt: "রসিদ প্রিন্ট করুন",
    upiIdLabel: "দোকানের UPI ID",
    shopNameLabel: "দোকানের নাম",
    dailyCashBtn: "দৈনিক ক্যাশ রিপোর্ট",
    dailyCashTitle: "আজকের হিসাব ও ক্যাশ সারাংশ",
    billedToday: "আজকের মোট বিল",
    collectedToday: "জমা / অগ্রিম",
    pendingTotalLabel: "মোট বাকি",
    exportCsvBtn: "CSV ডাউনলোড",
    copySummaryBtn: "সারাংশ কপি",
    byTradeLabel: "কাজের ধরন",
    quickDraftNotice: "AI ৪ সেকেন্ডের বেশি সময় নেওয়ায় দ্রুত খসড়া তৈরি হয়েছে। তথ্য যাচাই করুন।",
  },
  te: {
    brandName: "బోల్తా బహి",
    greeting: "నమస్తే, అనిల్",
    shopSubtitle: "అనిల్ రిపేర్ & సర్వీసెస్ · మెయిన్ మార్కెట్",
    tapToSpeak: "మాట్లాడటానికి నొక్కండి",
    tapToSpeakHint: "కస్టమర్ పేరు, పని, అడ్వాన్స్ మరియు తేదీ చెప్పండి",
    todaysJobs: "నేటి పనులు",
    pendingPayments: "రావాల్సిన బాకీ",
    readyForPickup: "సిద్ధమైన పనులు",
    recentJobCards: "ఇటీవలి జాబ్ కార్డులు",
    viewAll: "అన్నీ చూడండి",
    navHome: "హోమ్",
    navJobs: "పనులు",
    navCustomers: "కస్టమర్లు",
    navMore: "మరిన్ని",
    speakNaturally: "మీ భాషలో సహజంగా మాట్లాడండి",
    listeningText: "వింటున్నాను... పూర్తయ్యాక మైక్ నొక్కండి",
    tapMicToStart: "రికార్డ్ చేయడానికి మైక్ నొక్కండి",
    tapMicToStop: "ఆపడానికి నొక్కండి",
    simulatedBanner: "డెమో కోసం నమూనా వాయిస్ ఉపయోగించబడుతోంది",
    transcribedMessage: "వాయిస్ సందేశం",
    typedFallbackLabel: "లేదా ఇక్కడ టైప్ చేయండి",
    typedFallbackPlaceholder: "ఉదా: రమేష్, రెడ్‌మీ స్క్రీన్ రిపేర్, ₹800 అడ్వాన్స్, శుక్రవారం రెడీ",
    trySampleVoice: "నమూనా వాక్యం",
    createJobCard: "జాబ్ కార్డు సృష్టించండి",
    creatingJobCard: "సృష్టిస్తోంది...",
    customerDetails: "కస్టమర్",
    serviceDetails: "వస్తువు & పని",
    totalCost: "మొత్తం ధర",
    advancePaid: "అడ్వాన్స్",
    balanceDue: "మిగిలిన బాకీ",
    deliveryDate: "ఇచ్చే తేదీ",
    statusLabel: "పని స్థితి",
    statusInProgress: "జరుగుతోంది",
    statusReady: "సిద్ధం",
    statusDelivered: "అందించబడింది",
    sendWhatsApp: "వాట్సాప్ అప్‌డేట్ పంపండి",
    markReady: "సిద్ధమని గుర్తించండి",
    recordPayment: "చెల్లింపు నమోదు",
    searchJobsPlaceholder: "పేరు, ఫోన్ లేదా పని వెతకండి...",
    searchCustomersPlaceholder: "కస్టమర్ పేరు లేదా ఫోన్...",
    filterAll: "అన్నీ",
    filterInProgress: "జరుగుతోంది",
    filterReady: "సిద్ధం",
    filterPendingPayment: "బాకీ",
    totalJobsLabel: "మొత్తం పనులు",
    pendingBalanceLabel: "బాకీ",
    callCustomer: "కాల్",
    whatsappCustomer: "వాట్సాప్",
    customerHistory: "పనుల చరిత్ర",
    noJobsFound: "జాబ్ కార్డులు లేవు.",
    noCustomersFound: "కస్టమర్లు లేరు.",
    moreTitle: "దుకాణం & సెట్టింగ్స్",
    shopProfileTitle: "దుకాణం వివరాలు",
    languageTitle: "యాప్ భాష",
    voiceTipsTitle: "వాయిస్ ఉదాహరణలు",
    resetDemoData: "డెమో డేటా రీసెట్",
    backLabel: "వెనక్కి",
    editLabel: "మార్చు",
    saveChanges: "సేవ్ చేయి",
    cancelLabel: "రద్దు",
    paymentModalTitle: "చెల్లింపు నమోదు",
    amountToRecord: "అందిన మొత్తం (₹)",
    fullBalanceBtn: "పూర్తి బాకీ",
    confirmPayment: "చెల్లింపు సేవ్ చేయి",
    whatsappModalTitle: "వాట్సాప్ సందేశం",
    copyMessage: "సందేశం కాపీ",
    copied: "కాపీ అయింది",
    openWhatsApp: "వాట్సాప్ తెరవండి",
    estimatedPriceNote: "మొత్తం ధర అంచనా వేయబడింది. అవసరమైతే మార్చుకోండి.",
    paidInFull: "పూర్తిగా చెల్లించారు",
    dueLabel: "బాకీ",
    helpTipsBtn: "సహాయం & చిట్కాలు",
    voiceHelpModalTitle: "మీరు ఏమి మాట్లాడవచ్చు",
    voiceHelpSubtitle: "సహజంగా మాట్లాడండి. ప్రయత్నించడానికి ఏదైనా వాక్యంపై నొక్కండి:",
    tapPhraseToUse: "ప్రయత్నించడానికి నొక్కండి",
    tradeAll: "అన్ని దుకాణాలు",
    tradeMobile: "మొబైల్ రిపేర్",
    tradeTailor: "టైలర్",
    tradeMechanic: "మెకానిక్",
    tradeCobbler: "చెప్పులు కుట్టేవారు",
    tradeScrap: "పాత సామాను వ్యాపారి",
    readAloud: "వినండి",
    speakingLabel: "చదువుతోంది...",
    receiptQrBtn: "రసీదు & UPI QR",
    receiptTitle: "డిజిటల్ రసీదు",
    scanToPayUpi: "బాకీ చెల్లించడానికి ఏదైనా UPI యాప్‌తో స్కాన్ చేయండి",
    printReceipt: "రసీదు ప్రింట్",
    upiIdLabel: "దుకాణం UPI ID",
    shopNameLabel: "దుకాణం పేరు",
    dailyCashBtn: "రోజువారీ నగదు నివేదిక",
    dailyCashTitle: "నేటి ఖాతా & నగదు సారాంశం",
    billedToday: "నేటి మొత్తం బిల్లు",
    collectedToday: "వసూలైన మొత్తం",
    pendingTotalLabel: "మొత్తం బాకీ",
    exportCsvBtn: "CSV డౌన్‌లోడ్",
    copySummaryBtn: "సారాంశం కాపీ",
    byTradeLabel: "పని రకాలు",
    quickDraftNotice: "AI 4 సెకన్ల కంటే ఎక్కువ సమయం తీసుకున్నందున తక్షణ డ్రాఫ్ట్ రూపొందించబడింది. దయచేసి సరిచూసుకోండి.",
  },
};

export const SIMULATED_VOICE_SAMPLES: Record<LanguageCode, string[]> = {
  en: [
    "Add job for Ramesh, screen repair, 500 rupees.",
    "Ramesh, Redmi screen repair, ₹800 advance, ready Friday.",
    "Sunita Devi, 2 cotton kurta alteration, total ₹350, ₹100 advance, tomorrow evening.",
    "Irfan Bhai, Honda Activa clutch cable and service, ₹950 total, ₹300 advance, ready today.",
    "Prakash, leather office shoes sole stitching and polish, ₹250, ready Thursday.",
  ],
  hi: [
    "रमेश, रेडमी स्क्रीन रिपेयर, 800 रुपये एडवांस, शुक्रवार को तैयार।",
    "सुनीता देवी, 2 सलवार सूट फिटिंग, कुल 450 रुपये, 150 एडवांस, कल शाम।",
    "इरफान भाई, एक्टिवा सर्विस और ब्रेक पैड, 900 रुपये, 300 एडवांस, आज शाम।",
  ],
  ta: [
    "ரமேஷ், ரெட்மி ஸ்கிரீன் ரிப்பேர், ₹800 முன்பணம், வெள்ளிக்கிழமை தயார்.",
    "லட்சுமி, பிளவுஸ் தையல், மொத்தம் ₹600, ₹200 முன்பணம், நாளை மாலை.",
  ],
  mr: [
    "रमेश, रेडमी स्क्रीन रिपेअर, 800 रुपये ॲडव्हान्स, शुक्रवारी तयार.",
    "कविता, साडी फॉल पिको आणि ब्लाउज शिलाई, 550 रुपये, 200 ॲडव्हान्स, उद्या.",
  ],
  bn: [
    "রমেশ, রেডমি স্ক্রিন রিপেয়ার, 800 টাকা অগ্রিম, শুক্রবার রেডি।",
    "সুব্রত দা, বাইকের ব্রেক ও সার্ভিসিং, মোট 750 টাকা, 250 অগ্রিম, কাল বিকেল।",
  ],
  te: [
    "రమేష్, రెడ్‌మీ స్క్రీన్ రిపేర్, ₹800 అడ్వాన్స్, శుక్రవారం రెడీ.",
    "వెంకట్ రావు, బైక్ సర్వీసింగ్ మరియు ఆయిల్ ఛేంజ్, ₹850, ₹300 అడ్వాన్స్, రేపు.",
  ],
};

export const TRADE_VOICE_SAMPLES: Record<TradePreset, string[]> = {
  All: SIMULATED_VOICE_SAMPLES.en,
  "Mobile Repair": [
    "Add job for Ramesh, screen repair, 500 rupees.",
    "Ramesh, Redmi screen repair, ₹800 advance, ready Friday.",
    "Ananya, iPhone charging port clean and battery, ₹1200 total, ₹400 advance, tomorrow.",
  ],
  Tailor: [
    "Sunita Devi, 2 cotton kurta alteration, total ₹350, ₹100 advance, tomorrow evening.",
    "Kavita, silk saree fall pico and blouse stitching, ₹550 total, ₹200 advance, Friday.",
    "Meena, school uniform pant hem repair, ₹150, ready today.",
  ],
  Mechanic: [
    "Irfan Bhai, Honda Activa clutch cable and service, ₹950 total, ₹300 advance, ready today.",
    "Vikram, Splendor front brake pad and oil change, ₹650, ₹200 advance, tomorrow.",
    "Suresh, Hero bike chain tighten and puncture, ₹180, ready today.",
  ],
  Cobbler: [
    "Prakash, leather office shoes sole stitching and polish, ₹250, ready Thursday.",
    "Harpreet, formal boots heel replacement, ₹400 total, ₹100 advance, tomorrow.",
    "Deepak, school bag zip and strap stitching, ₹120, ready today.",
  ],
  "Scrap Dealer": [
    "Subhash Mandal, 14 kg copper wire and old battery scrap, ₹1850 total, ₹1000 advance, today.",
    "Raju, old washing machine motor and iron scrap, ₹720, ready today.",
    "Kamlesh, brass tap and newspaper lot, ₹540, tomorrow.",
  ],
};

export function getTradeLabel(trade: TradePreset, t: Strings): string {
  switch (trade) {
    case "Mobile Repair":
      return t.tradeMobile;
    case "Tailor":
      return t.tradeTailor;
    case "Mechanic":
      return t.tradeMechanic;
    case "Cobbler":
      return t.tradeCobbler;
    case "Scrap Dealer":
      return t.tradeScrap;
    default:
      return t.tradeAll;
  }
}

export function getStatusLabel(status: JobStatus, t: Strings): string {
  if (status === "In Progress") return t.statusInProgress;
  if (status === "Ready") return t.statusReady;
  return t.statusDelivered;
}

export function buildWhatsAppMessage(job: JobCard, lang: LanguageCode, shopName = "Anil Repair & Services"): string {
  const balance = formatINR(job.balanceDue);
  const total = formatINR(job.totalPrice);
  const delivery = formatShortDate(job.deliveryDate);

  switch (lang) {
    case "hi":
      return `नमस्ते ${job.customerName} जी,\n${shopName} की ओर से अपडेट:\nकाम: ${job.itemService} (${job.jobNumber})\nस्थिति: ${job.status === "Ready" ? "तैयार है (पिकअप के लिए उपलब्ध)" : job.status === "Delivered" ? "डिलीवर हो चुका है" : `काम जारी है (तैयार: ${delivery})`}\nकुल: ${total} | बकाया: ${balance}\nधन्यवाद!`;
    case "ta":
      return `வணக்கம் ${job.customerName},\n${shopName} தகவல்:\nவேலை: ${job.itemService} (${job.jobNumber})\nநிலை: ${job.status === "Ready" ? "தயாராக உள்ளது" : job.status === "Delivered" ? "வழங்கப்பட்டது" : `நடைபெறுகிறது (${delivery})`}\nமொத்தம்: ${total} | மீதி: ${balance}\nநன்றி!`;
    case "mr":
      return `नमस्कार ${job.customerName},\n${shopName} कडून अपडेट:\nकाम: ${job.itemService} (${job.jobNumber})\nस्थिती: ${job.status === "Ready" ? "तयार आहे (घेऊन जाण्यासाठी उपलब्ध)" : job.status === "Delivered" ? "दिले आहे" : `काम सुरू आहे (${delivery})`}\nएकूण: ${total} | बाकी: ${balance}\nधन्यवाद!`;
    case "bn":
      return `নমস্কার ${job.customerName},\n${shopName} থেকে আপডেট:\nকাজ: ${job.itemService} (${job.jobNumber})\nঅবস্থা: ${job.status === "Ready" ? "তৈরি হয়ে গেছে" : job.status === "Delivered" ? "ডেলিভারি সম্পন্ন" : `কাজ চলছে (${delivery})`}\nমোট: ${total} | বাকি: ${balance}\nধন্যবাদ!`;
    case "te":
      return `నమస్తే ${job.customerName},\n${shopName} నుండి అప్‌డేట్:\nపని: ${job.itemService} (${job.jobNumber})\nస్థితి: ${job.status === "Ready" ? "సిద్ధంగా ఉంది" : job.status === "Delivered" ? "అందించబడింది" : `జరుగుతోంది (${delivery})`}\nమొత్తం: ${total} | బాకీ: ${balance}\nధన్యవాదాలు!`;
    default:
      return `Namaste ${job.customerName},\nUpdate from ${shopName}:\nJob: ${job.itemService} (${job.jobNumber})\nStatus: ${job.status === "Ready" ? "Ready for pickup!" : job.status === "Delivered" ? "Delivered" : `In Progress (Expected: ${delivery})`}\nTotal: ${total} | Balance Due: ${balance}\nThank you!`;
  }
}

export function buildReadAloudConfirmation(job: JobCard, lang: LanguageCode): string {
  const delivery = formatShortDate(job.deliveryDate);
  const total = Math.round(job.totalPrice);
  const balance = Math.round(job.balanceDue);

  switch (lang) {
    case "hi":
      return `नमस्ते। ${job.customerName} का जॉब कार्ड: ${job.itemService}। कुल ${total} रुपये, बाकी ${balance} रुपये। डिलीवरी ${delivery}।`;
    case "ta":
      return `வணக்கம். ${job.customerName} வேலை அட்டை: ${job.itemService}. மொத்தம் ${total} ரூபாய், மீதி ${balance} ரூபாய்.`;
    case "mr":
      return `नमस्कार. ${job.customerName} यांचे जॉब कार्ड: ${job.itemService}. एकूण ${total} रुपये, बाकी ${balance} रुपये.`;
    case "bn":
      return `নমস্কার। ${job.customerName} এর জব কার্ড: ${job.itemService}। মোট ${total} টাকা, বাকি ${balance} টাকা।`;
    case "te":
      return `నమస్తే. ${job.customerName} జాబ్ కార్డ్: ${job.itemService}. మొత్తం ${total} రూపాయలు, బాకీ ${balance} రూపాయలు.`;
    default:
      return `Job card for ${job.customerName}. ${job.itemService}. Total ${total} rupees, balance due ${balance} rupees, ready ${delivery}.`;
  }
}
