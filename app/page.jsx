"use client"

import { useState, useEffect } from "react"
import LandingPage from "@/components/landing-page"
import Dashboard from "@/components/dashboard"
import CropAdvisory from "@/components/crop-advisory"
import PestControl from "@/components/pest-control"
import Marketplace from "@/components/marketplace"
import Community from "@/components/community"
import Tips from "@/components/tips"

// Translation data
const translations = {
  en: {
    // Landing
    heroTitle: "The Next Generation of Smart Farming",
    heroSubtitle:
      "We provide data-driven insights that enable sustainable agriculture and maximize your crop yields with AI-powered recommendations.",
    getStarted: "Get Started",
    learnMore: "Learn More",
    features: "Our Features",
    featuresSubtitle: "Everything you need to transform your farming experience",
    cropAdvisory: "Crop Advisory",
    cropAdvisoryDesc: "AI-powered crop recommendations based on soil, weather, and market analysis",
    pestControl: "Pest & Disease Control",
    pestControlDesc: "Early detection and treatment suggestions for crop protection",
    community: "Farming Community",
    communityDesc: "Connect with fellow farmers, share knowledge and experiences",
    tips: "Optimization Tips",
    tipsDesc: "Expert recommendations to maximize yield and minimize costs",
    marketplace: "Farmers Marketplace",
    marketplaceDesc: "Buy and sell agricultural products directly",
    active: "Active",
    comingSoon: "Coming Soon",
    stats: "Trusted by Farmers Across India",
    farmers: "Farmers",
    crops: "Crops Analyzed",
    accuracy: "Accuracy",
    states: "States",
    ctaTitle: "Ready to Transform Your Farming?",
    ctaSubtitle: "Join thousands of farmers who are already using TerraTech to grow smarter",
    startFree: "Start Free Today",
    footerAbout: "About TerraTech",
    footerAboutDesc: "Empowering farmers with technology for sustainable and profitable agriculture.",
    footerQuickLinks: "Quick Links",
    footerSupport: "Support",
    footerContact: "Contact",
    footerRights: "All rights reserved.",
    aboutUs: "About Us",
    aboutUsDesc:
      "This platform was created by 2 IITians with a mission of enabling smarter farming options to Indian farmers making use of most recent technological advancements",
    founder: "Founder",
    sophomore: "Sophomore - IIT Tirupati",

    // Dashboard
    hello: "Hello, Ms. Susmi!", // Updated greeting
    welcomeBack: "Welcome back to your smart farming dashboard",
    activeFarms: "Active Farms",
    totalCrops: "Total Crops",
    weather: "Weather",
    pendingTasks: "Pending Tasks",
    exploreFeatures: "Explore Features",
    recentActivities: "Recent Activities",
    activity1: "Rice crop entered vegetative growth stage",
    activity2: "Weather alert: Light rain expected tomorrow",
    activity3: "New pest control recommendation available",
    hoursAgo: "hours ago",
    daysAgo: "days ago",
    growthStage: "Crop Growth Stage",
    currentStage: "Current Stage",
    stageAdvice: "Stage-specific Advice",
    vegetativeAdvice:
      "Ensure adequate nitrogen supply and maintain proper water levels. Monitor for pest infestations during this crucial growth period.",
    planting: "Planting",
    germination: "Germination",
    vegetativeGrowth: "Vegetative Growth",
    flowering: "Flowering",
    maturity: "Maturity",
    harvest: "Harvest",
    home: "Home",
    farms: "Farms",
    messages: "Messages",
    settings: "Settings",

    // Pest Control
    pestControlTitle: "Pest & Disease Detection",
    uploadImage: "Upload Crop Image",
    uploadDesc: "Take or upload a photo of your affected crop for AI-powered disease detection",
    takePhoto: "Take Photo",
    uploadFile: "Upload File",
    analyzing: "Analyzing your crop image...",
    detectedDisease: "Detected Disease",
    confidence: "Confidence",
    symptoms: "Symptoms",
    treatment: "Treatment",
    prevention: "Prevention",
    uploadAnother: "Analyze Another Image",

    // Marketplace
    marketplaceTitle: "Farmers Marketplace",
    currentPrice: "Current Price",
    futurePrice: "Predicted Price",
    priceChange: "Price Change",
    priceHistory: "Price History (6 months)",
    buyNow: "Buy Now",
    sellNow: "Sell Now",
    perQuintalShort: "/quintal",

    // Crop Advisory
    locationPermission: "Location Permission Required",
    locationDesc:
      "Allow location access to get accurate farm mapping, local weather data, and soil information for better crop recommendations.",
    allowLocation: "Allow Location",
    skipForNow: "Skip for Now",
    benefit1: "Accurate farm boundary mapping",
    benefit2: "Real-time local weather data",
    benefit3: "Soil type identification",
    benefit4: "Region-specific recommendations",
    mapYourFarm: "Map Your Farm",
    polygonTool: "Polygon Drawing Tool",
    polygonDesc:
      "Click on the map to add points and create your farm boundary. Connect at least 3 points to form your field area.",
    startDrawing: "Start Drawing",
    finishDrawing: "Finish Drawing",
    gpsTool: "GPS Field Tracing",
    gpsDesc:
      "Walk or drive around your field perimeter. The system will automatically record your path and create the boundary.",
    startRecording: "Start GPS Recording",
    stopRecording: "Stop Recording",
    points: "Points",
    area: "Area",
    hectares: "hectares",
    recording: "Recording",
    distance: "Distance",
    meters: "meters",
    gpsAccuracy: "GPS Accuracy",
    clearMap: "Clear Map",
    continueWithFarm: "Continue with Farm Info",
    farmInformation: "Farm Information",
    farmName: "Farm Name",
    farmNamePlaceholder: "Enter your farm name",
    totalArea: "Total Area (Hectares)",
    soilType: "Soil Type",
    selectSoilType: "Select soil type",
    blackSoil: "Black Soil (Regur)",
    redSoil: "Red Soil",
    alluvialSoil: "Alluvial Soil",
    loamySoil: "Loamy Soil",
    sandySoil: "Sandy Soil",
    clayeySoil: "Clayey Soil",
    waterSource: "Water Source",
    selectWaterSource: "Select water source",
    rainwater: "Rainwater",
    well: "Well",
    borewell: "Borewell",
    canal: "Canal Irrigation",
    pond: "Pond",
    modernIrrigation: "Modern Irrigation System",
    yes: "Yes",
    no: "No",
    cultivationTimeline: "Cultivation Timeline",
    sowingDate: "Sowing Date",
    durationPreference: "Duration Preference",
    shortDuration: "Short (60-90 days)",
    mediumDuration: "Medium (90-150 days)",
    longDuration: "Long (150+ days)",
    currentSeason: "Current Season",
    selectSeason: "Select season",
    kharif: "Kharif (Jun-Oct)",
    rabi: "Rabi (Nov-Mar)",
    summer: "Summer (Mar-Jun)",
    zaid: "Zaid (Mar-Jun)",
    estimatedTimeline: "Estimated Timeline",
    plantingDate: "Planting Date",
    harvestDate: "Expected Harvest",
    getCropRecommendations: "Get Crop Recommendations",
    cropRecommendations: "Crop Recommendations",
    basedOnAnalysis: "Based on your farm data, soil type, weather patterns, and market analysis",
    highlyRecommended: "Highly Recommended",
    goodAlternative: "Good Alternative",
    fallbackOption: "Fallback Option",
    suitabilityScore: "Suitability Score",
    growingSeason: "Growing Season",
    duration: "Duration",
    waterNeed: "Water Need",
    temperature: "Temperature",
    expectedYield: "Expected Yield",
    marketPrice: "Market Price",
    whyThisCrop: "Why This Crop?",
    viewFullGuide: "View Full Guide",
    selectThisCrop: "Select This Crop",
    days: "days",
    perQuintal: "per quintal",
    perHectare: "per hectare",
    back: "Back",
    rice: "Rice",
    riceVariety: "IR-64 variety",
    riceLocal: "వరి (Vari)",
    maize: "Maize",
    maizeVariety: "Hybrid variety",
    maizeLocal: "మొక్కజొన్న (Mokkajonna)",
    pulses: "Pulses",
    pulsesVariety: "Black gram",
    pulsesLocal: "మినుములు (Minumulu)",
    reason1Rice: "Optimal soil pH for paddy cultivation",
    reason2Rice: "Adequate water availability from your source",
    reason3Rice: "Favorable monsoon forecast for the region",
    reason4Rice: "Strong market demand with good price outlook",
    reason1Maize: "Suitable for your soil type",
    reason2Maize: "Lower water requirement",
    reason3Maize: "Quick growth cycle",
    reason4Maize: "Good fodder value",
    reason1Pulses: "Improves soil nitrogen",
    reason2Pulses: "Drought resistant",
    reason3Pulses: "Short duration crop",
    reason4Pulses: "Stable market prices",
    moderate: "Moderate",
    high: "High",
    low: "Low",
  },
  te: {
    // Landing
    heroTitle: "స్మార్ట్ వ్యవసాయం యొక్క కొత్త తరం",
    heroSubtitle: "AI-ఆధారిత సిఫార్సులతో స్థిరమైన వ్యవసాయాన్ని ప్రారంభించి, మీ పంట దిగుబడిని గరిష్టం చేసే డేటా-ఆధారిత అంతర్దృష్టులను మేము అందిస్తాము.",
    getStarted: "ప్రారంభించండి",
    learnMore: "మరింత తెలుసుకోండి",
    features: "మా ఫీచర్లు",
    featuresSubtitle: "మీ వ్యవసాయ అనుభవాన్ని మార్చడానికి అవసరమైన అన్నీ",
    cropAdvisory: "పంట సలహా",
    cropAdvisoryDesc: "మట్టి, వాతావరణం మరియు మార్కెట్ విశ్లేషణ ఆధారంగా AI-ఆధారిత పంట సిఫార్సులు",
    pestControl: "తెగులు & వ్యాధి నియంత్రణ",
    pestControlDesc: "పంట రక్షణ కోసం ముందస్తు గుర్తింపు మరియు చికిత్స సూచనలు",
    community: "వ్యవసాయ సమాజం",
    communityDesc: "తోటి రైతులతో కనెక్ట్ అవ్వండి, జ్ఞానం మరియు అనుభవాలను పంచుకోండి",
    tips: "ఆప్టిమైజేషన్ టిప్స్",
    tipsDesc: "దిగుబడిని గరిష్టం చేయడానికి మరియు ఖర్చులను తగ్గించడానికి నిపుణుల సిఫార్సులు",
    marketplace: "రైతుల మార్కెట్‌ప్లేస్",
    marketplaceDesc: "వ్యవసాయ ఉత్పత్తులను నేరుగా కొనుగోలు చేయండి మరియు విక్రయించండి",
    active: "యాక్టివ్",
    comingSoon: "త్వరలో వస్తోంది",
    stats: "భారతదేశం అంతటా రైతులు నమ్ముతారు",
    farmers: "రైతులు",
    crops: "విశ్లేషించిన పంటలు",
    accuracy: "ఖచ్చితత్వం",
    states: "రాష్ట్రాలు",
    ctaTitle: "మీ వ్యవసాయాన్ని మార్చడానికి సిద్ధంగా ఉన్నారా?",
    ctaSubtitle: "స్మార్ట్‌గా పెరగడానికి ఇప్పటికే TerraTech ఉపయోగిస్తున్న వేలాది మంది రైతులలో చేరండి",
    startFree: "ఈరోజే ఉచితంగా ప్రారంభించండి",
    footerAbout: "TerraTech గురించి",
    footerAboutDesc: "స్థిరమైన మరియు లాభదాయకమైన వ్యవసాయం కోసం సాంకేతికతతో రైతులను శక్తివంతం చేయడం.",
    footerQuickLinks: "త్వరిత లింకులు",
    footerSupport: "సపోర్ట్",
    footerContact: "సంప్రదించండి",
    footerRights: "అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.",
    aboutUs: "మా గురించి",
    aboutUsDesc:
      "ఈ ప్లాట్‌ఫారమ్ 2 IITians చే రూపొందించబడింది, అత్యాధునిక సాంకేతిక పురోగతులను ఉపయోగించి భారతీయ రైతులకు స్మార్ట్ వ్యవసాయ ఎంపికలను అందించే లక్ష్యంతో",
    founder: "వ్యవస్థాపకుడు",
    sophomore: "సోఫోమోర్ - IIT తిరుపతి",

    // Dashboard
    hello: "నమస్కారం, Ms. సుస్మి!", // Updated greeting
    welcomeBack: "మీ స్మార్ట్ ఫార్మింగ్ డాష్‌బోర్డ్‌కు స్వాగతం",
    activeFarms: "యాక్టివ్ పొలాలు",
    totalCrops: "మొత్తం పంటలు",
    weather: "వాతావరణం",
    pendingTasks: "పెండింగ్ పనులు",
    exploreFeatures: "ఫీచర్లను అన్వేషించండి",
    recentActivities: "ఇటీవలి కార్యకలాపాలు",
    activity1: "వరి పంట వృద్ధి దశలోకి ప్రవేశించింది",
    activity2: "వాతావరణ హెచ్చరిక: రేపు తేలికపాటి వర్షం",
    activity3: "కొత్త తెగులు నియంత్రణ సిఫార్సు అందుబాటులో ఉంది",
    hoursAgo: "గంటల క్రితం",
    daysAgo: "రోజుల క్రితం",
    growthStage: "పంట పెరుగుదల దశ",
    currentStage: "ప్రస్తుత దశ",
    stageAdvice: "దశ-నిర్దిష్ట సలహా",
    vegetativeAdvice:
      "తగినంత నత్రజని సరఫరాను నిర్ధారించండి మరియు సరైన నీటి స్థాయిలను నిర్వహించండి. ఈ కీలకమైన పెరుగుదల కాలంలో తెగుళ్ల దాడిని పర్యవేక్షించండి.",
    planting: "నాటడం",
    germination: "మొలకెత్తడం",
    vegetativeGrowth: "శాఖీయ పెరుగుదల",
    flowering: "పుష్పించడం",
    maturity: "పరిపక్వత",
    harvest: "పంటకోత",
    home: "హోమ్",
    farms: "పొలాలు",
    messages: "సందేశాలు",
    settings: "సెట్టింగ్‌లు",

    // Pest Control
    pestControlTitle: "తెగులు & వ్యాధి గుర్తింపు",
    uploadImage: "పంట చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadDesc: "AI-ఆధారిత వ్యాధి గుర్తింపు కోసం మీ ప్రభావిత పంట యొక్క ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి",
    takePhoto: "ఫోటో తీయండి",
    uploadFile: "ఫైల్ అప్‌లోడ్",
    analyzing: "మీ పంట చిత్రాన్ని విశ్లేషిస్తోంది...",
    detectedDisease: "గుర్తించిన వ్యాధి",
    confidence: "నమ్మకం",
    symptoms: "లక్షణాలు",
    treatment: "చికిత్స",
    prevention: "నివారణ",
    uploadAnother: "మరొక చిత్రాన్ని విశ్లేషించండి",

    // Marketplace
    marketplaceTitle: "రైతుల మార్కెట్‌ప్లేస్",
    currentPrice: "ప్రస్తుత ధర",
    futurePrice: "అంచనా ధర",
    priceChange: "ధర మార్పు",
    priceHistory: "ధర చరిత్ర (6 నెలలు)",
    buyNow: "ఇప్పుడు కొనండి",
    sellNow: "ఇప్పుడు అమ్మండి",
    perQuintalShort: "/క్వింటాల్",

    // Crop Advisory (keeping same Telugu translations)
    locationPermission: "లొకేషన్ అనుమతి అవసరం",
    locationDesc: "మెరుగైన పంట సిఫార్సుల కోసం ఖచ్చితమైన పొలం మ్యాపింగ్, స్థానిక వాతావరణ డేటా మరియు మట్టి సమాచారాన్ని పొందడానికి లొకేషన్ యాక్సెస్‌ను అనుమతించండి.",
    allowLocation: "లొకేషన్ అనుమతించు",
    skipForNow: "ప్రస్తుతానికి స్కిప్ చేయండి",
    benefit1: "ఖచ్చితమైన పొలం సరిహద్దు మ్యాపింగ్",
    benefit2: "రియల్-టైమ్ స్థానిక వాతావరణ డేటా",
    benefit3: "మట్టి రకం గుర్తింపు",
    benefit4: "ప్రాంత-నిర్దిష్ట సిఫార్సులు",
    mapYourFarm: "మీ పొలాన్ని మ్యాప్ చేయండి",
    polygonTool: "పాలిగాన్ డ్రాయింగ్ టూల్",
    polygonDesc:
      "పాయింట్లను జోడించడానికి మ్యాప్‌పై క్లిక్ చేసి మీ పొలం సరిహద్దును సృష్టించండి. మీ పొలం ప్రాంతాన్ని రూపొందించడానికి కనీసం 3 పాయింట్లను కనెక్ట్ చేయండి.",
    startDrawing: "డ్రాయింగ్ ప్రారంభించు",
    finishDrawing: "డ్రాయింగ్ పూర్తి చేయి",
    gpsTool: "GPS ఫీల్డ్ ట్రేసింగ్",
    gpsDesc: "మీ పొలం చుట్టుకొలత చుట్టూ నడవండి లేదా డ్రైవ్ చేయండి. సిస్టమ్ స్వయంచాలకంగా మీ మార్గాన్ని రికార్డ్ చేస్తుంది మరియు సరిహద్దును సృష్టిస్తుంది.",
    startRecording: "GPS రికార్డింగ్ ప్రారంభించు",
    stopRecording: "రికార్డింగ్ ఆపు",
    points: "పాయింట్లు",
    area: "విస్తీర్ణం",
    hectares: "హెక్టార్లు",
    recording: "రికార్డింగ్",
    distance: "దూరం",
    meters: "మీటర్లు",
    gpsAccuracy: "GPS ఖచ్చితత్వం",
    clearMap: "మ్యాప్ క్లియర్ చేయి",
    continueWithFarm: "పొలం సమాచారంతో కొనసాగించు",
    farmInformation: "పొలం సమాచారం",
    farmName: "పొలం పేరు",
    farmNamePlaceholder: "మీ పొలం పేరు నమోదు చేయండి",
    totalArea: "మొత్తం విస్తీర్ణం (హెక్టార్లు)",
    soilType: "మట్టి రకం",
    selectSoilType: "మట్టి రకాన్ని ఎంచుకోండి",
    blackSoil: "నల్ల మట్టి (రేగూర్)",
    redSoil: "ఎర్ర మట్టి",
    alluvialSoil: "ఒండ్రు మట్టి",
    loamySoil: "లోమీ మట్టి",
    sandySoil: "ఇసుక మట్టి",
    clayeySoil: "బంక మట్టి",
    waterSource: "నీటి వనరు",
    selectWaterSource: "నీటి వనరును ఎంచుకోండి",
    rainwater: "వర్షపు నీరు",
    well: "బావి",
    borewell: "బోర్‌వెల్",
    canal: "కాలువ సాగునీరు",
    pond: "చెరువు",
    modernIrrigation: "ఆధునిక నీటిపారుదల వ్యవస్థ",
    yes: "అవును",
    no: "కాదు",
    cultivationTimeline: "సాగు కాలక్రమం",
    sowingDate: "విత్తన తేదీ",
    durationPreference: "వ్యవధి ప్రాధాన్యత",
    shortDuration: "స్వల్ప (60-90 రోజులు)",
    mediumDuration: "మధ్యస్థ (90-150 రోజులు)",
    longDuration: "దీర్ఘ (150+ రోజులు)",
    currentSeason: "ప్రస్తుత సీజన్",
    selectSeason: "సీజన్ ఎంచుకోండి",
    kharif: "ఖరీఫ్ (జూన్-అక్టో)",
    rabi: "రబీ (నవం-మార్చి)",
    summer: "వేసవి (మార్చి-జూన్)",
    zaid: "జైద్ (మార్చి-జూన్)",
    estimatedTimeline: "అంచనా కాలక్రమం",
    plantingDate: "నాటడం తేదీ",
    harvestDate: "అంచనా పంటకోత",
    getCropRecommendations: "పంట సిఫార్సులు పొందండి",
    cropRecommendations: "పంట సిఫార్సులు",
    basedOnAnalysis: "మీ పొలం డేటా, మట్టి రకం, వాతావరణ నమూనాలు మరియు మార్కెట్ విశ్లేషణ ఆధారంగా",
    highlyRecommended: "అత్యంత సిఫార్సు చేయబడింది",
    goodAlternative: "మంచి ప్రత్యామ్నాయం",
    fallbackOption: "ఫాల్‌బ్యాక్ ఎంపిక",
    suitabilityScore: "అనుకూలత స్కోర్",
    growingSeason: "పెరుగుదల సీజన్",
    duration: "వ్యవధి",
    waterNeed: "నీటి అవసరం",
    temperature: "ఉష్ణోగ్రత",
    expectedYield: "అంచనా దిగుబడి",
    marketPrice: "మార్కెట్ ధర",
    whyThisCrop: "ఈ పంట ఎందుకు?",
    viewFullGuide: "పూర్తి గైడ్ చూడండి",
    selectThisCrop: "ఈ పంటను ఎంచుకోండి",
    days: "రోజులు",
    perQuintal: "క్వింటాల్‌కు",
    perHectare: "హెక్టారుకు",
    back: "వెనుకకు",
    rice: "వరి",
    riceVariety: "IR-64 రకం",
    riceLocal: "వరి (Vari)",
    maize: "మొక్కజొన్న",
    maizeVariety: "హైబ్రిడ్ రకం",
    maizeLocal: "మొక్కజొన్న (Mokkajonna)",
    pulses: "పప్పుధాన్యాలు",
    pulsesVariety: "మినుములు",
    pulsesLocal: "మినుములు (Minumulu)",
    reason1Rice: "వరి సాగుకు అనుకూలమైన మట్టి pH",
    reason2Rice: "మీ వనరు నుండి తగినంత నీటి లభ్యత",
    reason3Rice: "ప్రాంతానికి అనుకూలమైన వర్షాకాలం అంచనా",
    reason4Rice: "మంచి ధర అవకాశంతో బలమైన మార్కెట్ డిమాండ్",
    reason1Maize: "మీ మట్టి రకానికి అనుకూలం",
    reason2Maize: "తక్కువ నీటి అవసరం",
    reason3Maize: "త్వరిత పెరుగుదల చక్రం",
    reason4Maize: "మంచి మేత విలువ",
    reason1Pulses: "మట్టి నత్రజనిని మెరుగుపరుస్తుంది",
    reason2Pulses: "కరువును తట్టుకుంటుంది",
    reason3Pulses: "స్వల్పకాలిక పంట",
    reason4Pulses: "స్థిరమైన మార్కెట్ ధరలు",
    moderate: "మధ్యస్థం",
    high: "అధికం",
    low: "తక్కువ",
  },
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState("landing")
  const [language, setLanguage] = useState("en")
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const savedLang = localStorage.getItem("terratech_language")
    if (savedLang) {
      setLanguage(savedLang)
    }
  }, [])

  const toggleLanguage = () => {
    const newLang = language === "en" ? "te" : "en"
    setLanguage(newLang)
    localStorage.setItem("terratech_language", newLang)
  }

  const navigateTo = (page) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentPage(page)
      setIsTransitioning(false)
    }, 300)
  }

  const t = translations[language]

  return (
    <div className={`min-h-screen transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
      {currentPage === "landing" && (
        <LandingPage t={t} language={language} toggleLanguage={toggleLanguage} navigateTo={navigateTo} />
      )}
      {currentPage === "dashboard" && (
        <Dashboard t={t} language={language} toggleLanguage={toggleLanguage} navigateTo={navigateTo} />
      )}
      {currentPage === "crop-advisory" && (
        <CropAdvisory t={t} language={language} toggleLanguage={toggleLanguage} navigateTo={navigateTo} />
      )}
      {currentPage === "pest-control" && (
        <PestControl t={t} language={language} toggleLanguage={toggleLanguage} navigateTo={navigateTo} />
      )}
      {currentPage === "marketplace" && (
        <Marketplace t={t} language={language} toggleLanguage={toggleLanguage} navigateTo={navigateTo} />
      )}
      {currentPage === "community" && (
        <Community t={t} language={language} toggleLanguage={toggleLanguage} navigateTo={navigateTo} />
      )}
      {currentPage === "tips" && (
        <Tips t={t} language={language} toggleLanguage={toggleLanguage} navigateTo={navigateTo} />
      )}
    </div>
  )
}
