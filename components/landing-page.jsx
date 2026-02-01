"use client"

import {
  Leaf,
  Bug,
  Users,
  Lightbulb,
  ShoppingBag,
  Globe,
  ArrowRight,
  TrendingUp,
  MapPin,
  Award,
  Instagram,
  Linkedin,
  Phone,
} from "lucide-react"

export default function LandingPage({ t, language, toggleLanguage, navigateTo }) {
  const features = [
    {
      icon: Leaf,
      title: t.cropAdvisory,
      desc: t.cropAdvisoryDesc,
      status: "active",
      color: "from-green-500 to-emerald-600",
      page: "crop-advisory",
    },
    {
      icon: Bug,
      title: t.pestControl,
      desc: t.pestControlDesc,
      status: "active",
      color: "from-orange-500 to-red-500",
      page: "pest-control",
    },
    {
      icon: Users,
      title: t.community,
      desc: t.communityDesc,
      status: "active",
      color: "from-blue-500 to-cyan-500",
      page: "community",
    },
    {
      icon: Lightbulb,
      title: t.tips,
      desc: t.tipsDesc,
      status: "active",
      color: "from-yellow-500 to-amber-500",
      page: "tips",
    },
    {
      icon: ShoppingBag,
      title: t.marketplace,
      desc: t.marketplaceDesc,
      status: "active",
      color: "from-purple-500 to-pink-500",
      page: "marketplace",
    },
  ]

  const stats = [
    { value: "50K+", label: t.farmers, icon: Users },
    { value: "250K+", label: t.crops, icon: Leaf },
    { value: "95%", label: t.accuracy, icon: Award },
    { value: "25+", label: t.states, icon: MapPin },
  ]

  const founders = [
    {
      name: "M.Susmitha",
      role: t.sophomore,
      instagram: "https://www.instagram.com/m.susmitha_07/",
      whatsapp: "9490920645",
      linkedin: "https://www.linkedin.com/in/susmitha-mangena-5a64a7338/",
      avatar: "/images/susmitha-anime.jpg",
    },
    {
      name: "Sai Siddharth M V",
      role: t.sophomore,
      instagram: "https://www.instagram.com/sai_siddharth1/",
      whatsapp: "9550853472",
      linkedin: "https://www.linkedin.com/in/m-v-sai-siddharth-2a3a23208/?originalSubdomain=in",
      avatar: "/images/siddharth-anime.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <img src="/terratech-logo.png" alt="TerraTech" className="h-12 w-auto" />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors text-green-700 font-medium"
              >
                <Globe className="w-4 h-4" />
                {language === "en" ? "EN" : "TE"}
              </button>
              <button
                onClick={() => navigateTo("dashboard")}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 hover:-translate-y-0.5 transition-all"
              >
                {t.getStarted}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                AI-Powered Smart Farming
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">{t.heroTitle}</h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">{t.heroSubtitle}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigateTo("dashboard")}
                  className="group flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-lg shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/40 hover:-translate-y-1 transition-all"
                >
                  {t.getStarted}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-green-200 text-green-700 font-semibold text-lg hover:bg-green-50 hover:border-green-300 transition-all">
                  {t.learnMore}
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 shadow-2xl">
                <img
                  src="/images/farm-20monitoring-20app-20-f0-9f-8d-8c.jpg"
                  alt="Farm Monitoring App"
                  className="w-full rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Yield Increase</p>
                      <p className="text-xl font-bold text-green-600">+32%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.features}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.featuresSubtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                onClick={() => feature.status === "active" && feature.page && navigateTo(feature.page)}
                className={`group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                  feature.status === "coming" ? "opacity-75" : "cursor-pointer"
                }`}
              >
                <div
                  className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium ${
                    feature.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {feature.status === "active" ? t.active : t.comingSoon}
                </div>

                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>

                {feature.status === "active" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      navigateTo(feature.page)
                    }}
                    className="mt-4 w-full py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {t.getStarted}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 px-4 bg-gradient-to-br from-green-600 to-emerald-700">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">{t.stats}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20"
              >
                <stat.icon className="w-8 h-8 text-green-200 mx-auto mb-3" />
                <p className="text-4xl sm:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-green-100 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.aboutUs}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">{t.aboutUsDesc}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {founders.map((founder, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-green-100"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 p-1 mb-4">
                    <img
                      src={founder.avatar || "/placeholder.svg"}
                      alt={founder.name}
                      className="w-full h-full rounded-full object-cover bg-white"
                    />
                  </div>
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium mb-2">
                    {t.founder}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{founder.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{founder.role}</p>

                  <div className="flex items-center gap-3">
                    <a
                      href={founder.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white hover:scale-110 transition-transform"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href={`https://wa.me/91${founder.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white hover:scale-110 transition-transform"
                    >
                      <Phone className="w-5 h-5" />
                    </a>
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white hover:scale-110 transition-transform"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 sm:p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('/abstract-farm-pattern.jpg')] opacity-10"></div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t.ctaTitle}</h2>
              <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">{t.ctaSubtitle}</p>
              <button
                onClick={() => navigateTo("dashboard")}
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-green-600 font-semibold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
              >
                {t.startFree}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">{t.footerAbout}</h3>
              <p className="text-green-100">{t.footerAboutDesc}</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">{t.footerQuickLinks}</h3>
              <ul className="space-y-2 text-green-100">
                <li>
                  <a href="#" className="hover:text-white transition">
                    {t.features}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    {t.aboutUs}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">{t.footerSupport}</h3>
              <ul className="space-y-2 text-green-100">
                <li>
                  <a href="mailto:ce24b024@iittp.ac.in" className="hover:text-white transition">
                    ce24b024@iittp.ac.in
                  </a>
                </li>
                <li>
                  <a href="tel:+919550853472" className="hover:text-white transition">
                    +91 9550853472
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-green-100 hover:text-white transition">
                  <Globe className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-green-500 pt-8 text-center text-green-100">
            <p>Made with ❤️ for India 🇮🇳 • {t.footerRights}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
