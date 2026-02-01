"use client"

import { useState, useRef } from "react"
import { Globe, ArrowLeft, Camera, AlertTriangle, CheckCircle2, Shield, Loader2 } from "lucide-react"

export default function PestControl({ t, language, toggleLanguage, navigateTo }) {
  const [step, setStep] = useState("upload") // upload, analyzing, result
  const [selectedImage, setSelectedImage] = useState(null)
  const [result, setResult] = useState(null)
  const fileInputRef = useRef(null)

  // Disease database for simulation
  const diseaseDatabase = [
    {
      name: "Leaf Blight",
      nameTE: "ఆకు తెగులు",
      confidence: 94,
      symptoms: ["Yellow-brown lesions on leaves", "Wilting of affected leaves", "Dark spots with concentric rings"],
      symptomsTE: ["ఆకులపై పసుపు-గోధుమ రంగు మచ్చలు", "ప్రభావిత ఆకులు వాడిపోవడం", "కేంద్రీకృత వలయాలతో నల్ల మచ్చలు"],
      treatment: [
        "Apply copper-based fungicide (2g/L water)",
        "Remove and destroy infected leaves",
        "Spray Mancozeb 75% WP at 2.5g/L",
        "Apply neem oil solution (5ml/L) as preventive",
      ],
      treatmentTE: [
        "రాగి ఆధారిత శిలీంద్ర సంహారిణి వేయండి (2గ్రా/లీ నీటికి)",
        "సోకిన ఆకులను తొలగించి నాశనం చేయండి",
        "మాంకోజెబ్ 75% WP 2.5గ్రా/లీ చొప్పున పిచికారీ చేయండి",
        "వేప నూనె ద్రావణం (5మి.లీ/లీ) నివారణగా వేయండి",
      ],
      prevention: [
        "Maintain proper plant spacing",
        "Avoid overhead irrigation",
        "Use disease-resistant varieties",
        "Practice crop rotation",
      ],
      preventionTE: [
        "సరైన మొక్కల అంతరాన్ని నిర్వహించండి",
        "ఓవర్‌హెడ్ నీటిపారుదలను నివారించండి",
        "వ్యాధి నిరోధక రకాలను ఉపయోగించండి",
        "పంట మార్పిడి అభ్యాసం చేయండి",
      ],
      severity: "moderate",
      color: "from-orange-500 to-amber-500",
    },
    {
      name: "Powdery Mildew",
      nameTE: "పౌడరీ మిల్డ్యూ",
      confidence: 89,
      symptoms: ["White powdery coating on leaves", "Curling and distortion of leaves", "Stunted plant growth"],
      symptomsTE: ["ఆకులపై తెల్లటి పొడి పొర", "ఆకులు చుట్టుకుపోవడం మరియు వికృతం", "మొక్క పెరుగుదల ఆగిపోవడం"],
      treatment: [
        "Spray sulfur-based fungicide",
        "Apply potassium bicarbonate solution",
        "Use Trichoderma-based biocontrol",
        "Spray milk solution (1:9 ratio with water)",
      ],
      treatmentTE: [
        "సల్ఫర్ ఆధారిత శిలీంద్ర సంహారిణి పిచికారీ చేయండి",
        "పొటాషియం బైకార్బోనేట్ ద్రావణం వేయండి",
        "ట్రైకోడెర్మా ఆధారిత జీవ నియంత్రణ ఉపయోగించండి",
        "పాల ద్రావణం (నీటితో 1:9 నిష్పత్తి) పిచికారీ చేయండి",
      ],
      prevention: [
        "Ensure good air circulation",
        "Avoid excessive nitrogen fertilization",
        "Water at soil level, not on leaves",
        "Remove plant debris regularly",
      ],
      preventionTE: [
        "మంచి గాలి ప్రసరణ నిర్ధారించండి",
        "అధిక నత్రజని ఎరువులను నివారించండి",
        "ఆకులపై కాకుండా నేల స్థాయిలో నీరు పెట్టండి",
        "మొక్కల వ్యర్థాలను క్రమం తప్పకుండా తొలగించండి",
      ],
      severity: "mild",
      color: "from-yellow-500 to-orange-500",
    },
    {
      name: "Bacterial Wilt",
      nameTE: "బాక్టీరియల్ విల్ట్",
      confidence: 91,
      symptoms: [
        "Sudden wilting of entire plant",
        "Brown discoloration of stems",
        "Oozing of bacterial slime when stem cut",
      ],
      symptomsTE: ["మొత్తం మొక్క అకస్మాత్తుగా వాడిపోవడం", "కాండాల గోధుమ రంగు మారడం", "కాండం కోసినప్పుడు బాక్టీరియల్ స్లైమ్ కారడం"],
      treatment: [
        "Remove and destroy infected plants immediately",
        "Apply copper hydroxide to soil",
        "Use Pseudomonas fluorescens as biocontrol",
        "Solarize soil for 4-6 weeks",
      ],
      treatmentTE: [
        "సోకిన మొక్కలను వెంటనే తొలగించి నాశనం చేయండి",
        "నేలకు కాపర్ హైడ్రాక్సైడ్ వేయండి",
        "సూడోమోనాస్ ఫ్లోరెసెన్స్ జీవ నియంత్రణగా ఉపయోగించండి",
        "4-6 వారాలు నేలను సోలరైజ్ చేయండి",
      ],
      prevention: [
        "Use certified disease-free seeds",
        "Practice 3-4 year crop rotation",
        "Maintain proper drainage",
        "Avoid injury to plant roots",
      ],
      preventionTE: [
        "ధృవీకరించబడిన వ్యాధి రహిత విత్తనాలు ఉపయోగించండి",
        "3-4 సంవత్సరాల పంట మార్పిడి అభ్యాసం చేయండి",
        "సరైన డ్రైనేజీ నిర్వహించండి",
        "మొక్కల వేర్లకు గాయం కాకుండా చూసుకోండి",
      ],
      severity: "severe",
      color: "from-red-500 to-rose-600",
    },
  ]

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result)
        analyzeImage()
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = () => {
    setStep("analyzing")
    // Simulate AI analysis
    setTimeout(() => {
      const randomDisease = diseaseDatabase[Math.floor(Math.random() * diseaseDatabase.length)]
      setResult(randomDisease)
      setStep("result")
    }, 3000)
  }

  const resetAnalysis = () => {
    setSelectedImage(null)
    setResult(null)
    setStep("upload")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigateTo("dashboard")}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-lg font-bold text-gray-900">{t.pestControlTitle}</h1>
                <p className="text-xs text-gray-500">AI-Powered Detection</p>
              </div>
            </div>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors text-green-700 font-medium text-sm"
            >
              <Globe className="w-4 h-4" />
              {language === "en" ? "EN" : "TE"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Upload Step */}
        {step === "upload" && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">{t.uploadImage}</h2>
              <p className="text-gray-600 mt-2">{t.uploadDesc}</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-10 h-10 text-white" />
                </div>
                <p className="text-lg font-medium text-gray-700 mb-2">{t.takePhoto}</p>
                <p className="text-sm text-gray-500">or</p>
                <p className="text-lg font-medium text-gray-700 mt-2">{t.uploadFile}</p>
                <p className="text-xs text-gray-400 mt-4">Supports JPG, PNG, HEIC</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            {/* Sample Images */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Sample Detection Examples</h3>
              <div className="grid grid-cols-3 gap-4">
                {["leaf with yellow spots", "plant with white powder on leaves", "wilted tomato plant"].map(
                  (query, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedImage(`/placeholder.svg?height=200&width=200&query=${query}`)
                        analyzeImage()
                      }}
                      className="aspect-square rounded-xl overflow-hidden hover:ring-2 hover:ring-green-500 transition-all"
                    >
                      <img
                        src={`/.jpg?height=200&width=200&query=${query}`}
                        alt={`Sample ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        )}

        {/* Analyzing Step */}
        {step === "analyzing" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center max-w-md w-full">
              {selectedImage && (
                <div className="w-48 h-48 rounded-2xl overflow-hidden mx-auto mb-6">
                  <img
                    src={selectedImage || "/placeholder.svg"}
                    alt="Uploaded crop"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t.analyzing}</h3>
              <div className="space-y-2 mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>Image quality verified</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Loader2 className="w-4 h-4 text-orange-500 animate-spin" />
                  <span>Analyzing plant health...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Result Step */}
        {step === "result" && result && (
          <div className="space-y-6">
            {/* Disease Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className={`px-6 py-4 bg-gradient-to-r ${result.color} text-white`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6" />
                    <div>
                      <p className="text-sm opacity-90">{t.detectedDisease}</p>
                      <h3 className="text-xl font-bold">{language === "en" ? result.name : result.nameTE}</h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90">{t.confidence}</p>
                    <p className="text-2xl font-bold">{result.confidence}%</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Uploaded Image */}
                {selectedImage && (
                  <div className="flex justify-center">
                    <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={selectedImage || "/placeholder.svg"}
                        alt="Analyzed crop"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* Severity Indicator */}
                <div className="flex items-center justify-center gap-4">
                  <span className="text-sm text-gray-600">Severity:</span>
                  <div
                    className={`px-4 py-2 rounded-full font-medium text-sm ${
                      result.severity === "severe"
                        ? "bg-red-100 text-red-700"
                        : result.severity === "moderate"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {result.severity.charAt(0).toUpperCase() + result.severity.slice(1)}
                  </div>
                </div>

                {/* Symptoms */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    {t.symptoms}
                  </h4>
                  <ul className="space-y-2">
                    {(language === "en" ? result.symptoms : result.symptomsTE).map((symptom, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0"></span>
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Treatment */}
                <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                  <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    {t.treatment}
                  </h4>
                  <ul className="space-y-2">
                    {(language === "en" ? result.treatment : result.treatmentTE).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-green-700">
                        <span className="w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center text-xs flex-shrink-0">
                          {i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prevention */}
                <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                  <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    {t.prevention}
                  </h4>
                  <ul className="space-y-2">
                    {(language === "en" ? result.prevention : result.preventionTE).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-blue-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={resetAnalysis}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold hover:shadow-lg transition-all"
              >
                {t.uploadAnother}
              </button>
              <button
                onClick={() => navigateTo("dashboard")}
                className="flex-1 py-4 rounded-xl border-2 border-green-500 text-green-600 font-semibold hover:bg-green-50 transition-all"
              >
                {t.back} to Dashboard
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
