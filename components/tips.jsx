"use client"

import { Lightbulb, ArrowLeft, Globe, Droplets, Sun, Bug, AlertCircle, Leaf } from "lucide-react"

export default function Tips({ t, language, toggleLanguage, navigateTo }) {
  const optimizationTips = [
    {
      category: t.irrigation,
      icon: Droplets,
      color: "from-blue-500 to-cyan-500",
      tips: [
        { title: t.drip_irrigation, desc: "Save up to 60% water with drip irrigation systems" },
        { title: t.soil_moisture, desc: "Check soil moisture before watering to avoid overwatering" },
        { title: t.early_watering, desc: "Water early morning to reduce evaporation losses" },
      ],
    },
    {
      category: t.pest_management,
      icon: Bug,
      color: "from-orange-500 to-red-500",
      tips: [
        { title: t.organic_pesticides, desc: "Use neem oil and organic pesticides for pest control" },
        { title: t.crop_rotation, desc: "Rotate crops to prevent pest buildup and disease spread" },
        { title: t.monitor_fields, desc: "Monitor fields regularly for early pest detection" },
      ],
    },
    {
      category: t.soil_health,
      icon: Leaf,
      color: "from-green-500 to-emerald-500",
      tips: [
        { title: t.composting, desc: "Use compost and organic matter to improve soil fertility" },
        { title: t.crop_residue, desc: "Retain crop residue to prevent soil erosion" },
        { title: t.soil_testing, desc: "Get soil tested annually for nutrient levels" },
      ],
    },
    {
      category: t.fertilization,
      icon: Sun,
      color: "from-yellow-500 to-amber-500",
      tips: [
        { title: t.balanced_nutrients, desc: "Use balanced NPK fertilizers based on crop requirements" },
        { title: t.split_application, desc: "Apply fertilizers in splits for better nutrient uptake" },
        { title: t.micronutrients, desc: "Add micronutrients like zinc and boron when needed" },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigateTo("dashboard")}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">{t.back}</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors text-green-700 font-medium text-sm"
              >
                <Globe className="w-4 h-4" />
                {language === "en" ? "EN" : "TE"}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-3xl p-8 text-white mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Lightbulb className="w-12 h-12" />
            <h1 className="text-4xl font-bold">{t.optimizationTips}</h1>
          </div>
          <p className="text-lg text-amber-100">
            Learn proven farming techniques to maximize your crop yield and minimize resource usage
          </p>
        </div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {optimizationTips.map((category, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              {/* Category Header */}
              <div className={`bg-gradient-to-br ${category.color} rounded-xl p-4 mb-6`}>
                <div className="flex items-center gap-3 text-white">
                  <category.icon className="w-8 h-8" />
                  <h2 className="text-2xl font-bold">{category.category}</h2>
                </div>
              </div>

              {/* Tips List */}
              <div className="space-y-4">
                {category.tips.map((tip, tipIdx) => (
                  <div key={tipIdx} className="border-l-4 border-yellow-500 pl-4 py-2">
                    <h3 className="font-semibold text-gray-900 mb-1 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                      {tip.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Best Practices Banner */}
        <div className="mt-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3">{t.bestPractices}</h3>
              <ul className="space-y-2 text-green-100">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  Follow weather forecasts for optimal planting and harvesting times
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  Maintain field records to track which practices work best for your land
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  Connect with local agricultural extension officers for personalized guidance
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  Invest in quality seeds and use certified seedlings for better results
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Back to Dashboard Button */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => navigateTo("dashboard")}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-semibold hover:shadow-lg transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </main>
    </div>
  )
}
