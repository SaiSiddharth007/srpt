"use client"

import {
  Leaf,
  Bug,
  Users,
  Lightbulb,
  ShoppingBag,
  Globe,
  Bell,
  User,
  Home,
  Map,
  MessageSquare,
  Settings,
  CheckCircle2,
  AlertCircle,
  Thermometer,
  Clock,
} from "lucide-react"

export default function Dashboard({ t, language, toggleLanguage, navigateTo }) {
  const quickStats = [
    { icon: Map, value: "3", label: t.activeFarms, color: "bg-green-500" },
    { icon: Leaf, value: "8", label: t.totalCrops, color: "bg-emerald-500" },
    { icon: Thermometer, value: "28°C", label: t.weather, color: "bg-blue-500" },
    { icon: Clock, value: "5", label: t.pendingTasks, color: "bg-orange-500" },
  ]

  const features = [
    {
      icon: Leaf,
      title: t.cropAdvisory,
      status: "active",
      color: "from-green-500 to-emerald-600",
      page: "crop-advisory",
    },
    {
      icon: Bug,
      title: t.pestControl,
      status: "active",
      color: "from-orange-500 to-red-500",
      page: "pest-control",
    },
    {
      icon: Users,
      title: t.community,
      status: "active",
      color: "from-blue-500 to-cyan-500",
      page: "community",
    },
    {
      icon: Lightbulb,
      title: t.tips,
      status: "active",
      color: "from-yellow-500 to-amber-500",
      page: "tips",
    },
    {
      icon: ShoppingBag,
      title: t.marketplace,
      status: "active",
      color: "from-purple-500 to-pink-500",
      page: "marketplace",
    },
  ]

  const activities = [
    { icon: Leaf, text: t.activity1, time: `2 ${t.hoursAgo}`, color: "bg-green-500" },
    { icon: AlertCircle, text: t.activity2, time: `5 ${t.hoursAgo}`, color: "bg-blue-500" },
    { icon: Bug, text: t.activity3, time: `1 ${t.daysAgo}`, color: "bg-orange-500" },
  ]

  const growthStages = [
    { name: t.planting, status: "completed" },
    { name: t.germination, status: "completed" },
    { name: t.vegetativeGrowth, status: "current" },
    { name: t.flowering, status: "pending" },
    { name: t.maturity, status: "pending" },
    { name: t.harvest, status: "pending" },
  ]

  const bottomNav = [
    { icon: Home, label: t.home, active: true },
    { icon: Map, label: t.farms, active: false },
    { icon: MessageSquare, label: t.messages, active: false },
    { icon: Settings, label: t.settings, active: false },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src="/terratech-logo.png" alt="TerraTech" className="h-12 w-auto" />
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-gray-900">Hello, Ms. Ria!</h1>
                <p className="text-xs text-gray-500">{t.welcomeBack}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors text-green-700 font-medium text-sm"
              >
                <Globe className="w-4 h-4" />
                {language === "en" ? "EN" : "TE"}
              </button>
              <button className="relative p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500"></span>
              </button>
              <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                <User className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Welcome Banner - Mobile */}
        <div className="sm:hidden bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-4 text-white">
          <h1 className="text-xl font-bold">Hello, Ms. Ria!</h1>
          <p className="text-sm text-green-100">{t.welcomeBack}</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">{t.exploreFeatures}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {features.map((feature, index) => (
              <button
                key={index}
                onClick={() => feature.status === "active" && navigateTo(feature.page)}
                disabled={feature.status === "coming"}
                className={`group bg-white rounded-2xl p-4 shadow-sm text-left transition-all ${
                  feature.status === "active"
                    ? "hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                    : "opacity-60 cursor-not-allowed"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-medium text-gray-900 text-sm">{feature.title}</p>
                <span
                  className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                    feature.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {feature.status === "active" ? t.active : t.comingSoon}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.recentActivities}</h2>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={index} className="flex gap-4">
                  <div className="relative">
                    <div className={`w-10 h-10 rounded-full ${activity.color} flex items-center justify-center`}>
                      <activity.icon className="w-5 h-5 text-white" />
                    </div>
                    {index < activities.length - 1 && (
                      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-gray-200"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-sm text-gray-700">{activity.text}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Growth Stage */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.growthStage}</h2>

            {/* Progress Bar */}
            <div className="relative mb-6">
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-[45%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
              </div>
              <div className="flex justify-between mt-2">
                {growthStages.map((stage, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center ${
                      index === 0 ? "items-start" : index === growthStages.length - 1 ? "items-end" : ""
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        stage.status === "completed"
                          ? "bg-green-500 border-green-500"
                          : stage.status === "current"
                            ? "bg-white border-green-500 ring-4 ring-green-500/30 animate-pulse"
                            : "bg-gray-200 border-gray-300"
                      }`}
                    >
                      {stage.status === "completed" && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage Labels */}
            <div className="grid grid-cols-6 gap-1 text-center mb-6">
              {growthStages.map((stage, index) => (
                <div
                  key={index}
                  className={`text-xs ${stage.status === "current" ? "text-green-600 font-semibold" : "text-gray-500"}`}
                >
                  {stage.name}
                </div>
              ))}
            </div>

            {/* Current Stage Info */}
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium text-green-700">
                  {t.currentStage}: {t.vegetativeGrowth}
                </span>
              </div>
              <p className="text-sm text-green-600">{t.stageAdvice}</p>
              <p className="text-xs text-green-500 mt-2">{t.vegetativeAdvice}</p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">{t.ctaTitle}</h3>
            <p className="text-green-100 text-sm mt-1">{t.ctaSubtitle}</p>
          </div>
          <button
            onClick={() => navigateTo("crop-advisory")}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-green-600 font-semibold hover:bg-green-50 transition-colors"
          >
            {t.cropAdvisory}
          </button>
        </div>
      </main>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
        <div className="flex items-center justify-around">
          {bottomNav.map((item, index) => (
            <button
              key={index}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                item.active ? "text-green-600 bg-green-50" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
