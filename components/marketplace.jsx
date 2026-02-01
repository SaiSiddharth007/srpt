"use client"

import { useState } from "react"
import { Globe, ArrowLeft, TrendingUp, TrendingDown, ShoppingCart, DollarSign } from "lucide-react"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"

export default function Marketplace({ t, language, toggleLanguage, navigateTo }) {
  const [selectedCrop, setSelectedCrop] = useState(null)
  const [showingBuyers, setShowingBuyers] = useState(false)
  const [selectedCropForSale, setSelectedCropForSale] = useState(null)

  // Buyers/Middlemen data
  const buyers = [
    {
      id: 1,
      name: "Sharma Agricultural Traders",
      type: "Wholesaler",
      offeredPrice: 2100,
      minQuantity: "100 quintals",
      rating: 4.8,
      contact: "+91 9876543210",
    },
    {
      id: 2,
      name: "FreshVeg Supplies Ltd",
      type: "Retail Chain",
      offeredPrice: 2250,
      minQuantity: "50 quintals",
      rating: 4.6,
      contact: "+91 9876543211",
    },
    {
      id: 3,
      name: "Export Partners Inc",
      type: "Exporter",
      offeredPrice: 2400,
      minQuantity: "500 quintals",
      rating: 4.9,
      contact: "+91 9876543212",
    },
    {
      id: 4,
      name: "Local Mandai Market",
      type: "Market Authority",
      offeredPrice: 2150,
      minQuantity: "10 quintals",
      rating: 4.5,
      contact: "+91 9876543213",
    },
    {
      id: 5,
      name: "Premium Quality Foods",
      type: "Organic Distributor",
      offeredPrice: 2500,
      minQuantity: "200 quintals",
      rating: 4.7,
      contact: "+91 9876543214",
    },
  ]

  const handleSellNow = (crop) => {
    setSelectedCropForSale(crop)
    setShowingBuyers(true)
  }

  // Crop data with price history
  const crops = [
    {
      name: "Rice (Paddy)",
      nameTE: "వరి",
      image: "/rice-paddy-grains.jpg",
      currentPrice: 2180,
      futurePrice: 2350,
      unit: "quintal",
      priceChange: 7.8,
      trending: "up",
      color: "#10B981",
      history: [
        { month: "Jul", price: 2050 },
        { month: "Aug", price: 2080 },
        { month: "Sep", price: 2120 },
        { month: "Oct", price: 2100 },
        { month: "Nov", price: 2150 },
        { month: "Dec", price: 2180 },
      ],
      forecast: [
        { month: "Jan", price: 2220 },
        { month: "Feb", price: 2280 },
        { month: "Mar", price: 2350 },
      ],
    },
    {
      name: "Wheat",
      nameTE: "గోధుమ",
      image: "/wheat-grains-golden.jpg",
      currentPrice: 2275,
      futurePrice: 2400,
      unit: "quintal",
      priceChange: 5.5,
      trending: "up",
      color: "#F59E0B",
      history: [
        { month: "Jul", price: 2150 },
        { month: "Aug", price: 2180 },
        { month: "Sep", price: 2200 },
        { month: "Oct", price: 2220 },
        { month: "Nov", price: 2250 },
        { month: "Dec", price: 2275 },
      ],
      forecast: [
        { month: "Jan", price: 2320 },
        { month: "Feb", price: 2360 },
        { month: "Mar", price: 2400 },
      ],
    },
    {
      name: "Maize (Corn)",
      nameTE: "మొక్కజొన్న",
      image: "/corn-maize-yellow.jpg",
      currentPrice: 1962,
      futurePrice: 2100,
      unit: "quintal",
      priceChange: 7.0,
      trending: "up",
      color: "#EAB308",
      history: [
        { month: "Jul", price: 1850 },
        { month: "Aug", price: 1880 },
        { month: "Sep", price: 1900 },
        { month: "Oct", price: 1920 },
        { month: "Nov", price: 1940 },
        { month: "Dec", price: 1962 },
      ],
      forecast: [
        { month: "Jan", price: 2000 },
        { month: "Feb", price: 2050 },
        { month: "Mar", price: 2100 },
      ],
    },
    {
      name: "Cotton",
      nameTE: "పత్తి",
      image: "/cotton-bolls-white-fluffy.jpg",
      currentPrice: 6620,
      futurePrice: 6200,
      unit: "quintal",
      priceChange: -6.3,
      trending: "down",
      color: "#EC4899",
      history: [
        { month: "Jul", price: 6800 },
        { month: "Aug", price: 6750 },
        { month: "Sep", price: 6700 },
        { month: "Oct", price: 6680 },
        { month: "Nov", price: 6650 },
        { month: "Dec", price: 6620 },
      ],
      forecast: [
        { month: "Jan", price: 6500 },
        { month: "Feb", price: 6350 },
        { month: "Mar", price: 6200 },
      ],
    },
    {
      name: "Soybean",
      nameTE: "సోయాబీన్",
      image: "/soybean-seeds.jpg",
      currentPrice: 4600,
      futurePrice: 4900,
      unit: "quintal",
      priceChange: 6.5,
      trending: "up",
      color: "#84CC16",
      history: [
        { month: "Jul", price: 4300 },
        { month: "Aug", price: 4350 },
        { month: "Sep", price: 4400 },
        { month: "Oct", price: 4480 },
        { month: "Nov", price: 4550 },
        { month: "Dec", price: 4600 },
      ],
      forecast: [
        { month: "Jan", price: 4700 },
        { month: "Feb", price: 4800 },
        { month: "Mar", price: 4900 },
      ],
    },
    {
      name: "Groundnut",
      nameTE: "వేరుశెనగ",
      image: "/peanuts-groundnuts.jpg",
      currentPrice: 5850,
      futurePrice: 6100,
      unit: "quintal",
      priceChange: 4.3,
      trending: "up",
      color: "#D97706",
      history: [
        { month: "Jul", price: 5600 },
        { month: "Aug", price: 5650 },
        { month: "Sep", price: 5700 },
        { month: "Oct", price: 5750 },
        { month: "Nov", price: 5800 },
        { month: "Dec", price: 5850 },
      ],
      forecast: [
        { month: "Jan", price: 5950 },
        { month: "Feb", price: 6020 },
        { month: "Mar", price: 6100 },
      ],
    },
    {
      name: "Sugarcane",
      nameTE: "చెరుకు",
      image: "/sugarcane-stalks.jpg",
      currentPrice: 315,
      futurePrice: 340,
      unit: "quintal",
      priceChange: 7.9,
      trending: "up",
      color: "#14B8A6",
      history: [
        { month: "Jul", price: 290 },
        { month: "Aug", price: 295 },
        { month: "Sep", price: 300 },
        { month: "Oct", price: 305 },
        { month: "Nov", price: 310 },
        { month: "Dec", price: 315 },
      ],
      forecast: [
        { month: "Jan", price: 325 },
        { month: "Feb", price: 332 },
        { month: "Mar", price: 340 },
      ],
    },
    {
      name: "Turmeric",
      nameTE: "పసుపు",
      image: "/turmeric-root-powder-yellow.jpg",
      currentPrice: 13500,
      futurePrice: 14200,
      unit: "quintal",
      priceChange: 5.2,
      trending: "up",
      color: "#F97316",
      history: [
        { month: "Jul", price: 12800 },
        { month: "Aug", price: 12950 },
        { month: "Sep", price: 13100 },
        { month: "Oct", price: 13250 },
        { month: "Nov", price: 13400 },
        { month: "Dec", price: 13500 },
      ],
      forecast: [
        { month: "Jan", price: 13750 },
        { month: "Feb", price: 14000 },
        { month: "Mar", price: 14200 },
      ],
    },
  ]

  const combinedData = selectedCrop
    ? [
        ...selectedCrop.history.map((d) => ({ ...d, type: "history" })),
        ...selectedCrop.forecast.map((d) => ({ ...d, type: "forecast" })),
      ]
    : []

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
                <h1 className="text-lg font-bold text-gray-900">{t.marketplaceTitle}</h1>
                <p className="text-xs text-gray-500">Live Prices & Forecasts</p>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Crop Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {crops.map((crop, index) => (
            <button
              key={index}
              onClick={() => setSelectedCrop(crop)}
              className={`bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all text-left ${
                selectedCrop?.name === crop.name ? "ring-2 ring-green-500" : ""
              }`}
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden mx-auto mb-3">
                <img src={crop.image || "/placeholder.svg"} alt={crop.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm text-center mb-1">
                {language === "en" ? crop.name : crop.nameTE}
              </h3>
              <p className="text-lg font-bold text-center" style={{ color: crop.color }}>
                ₹{crop.currentPrice.toLocaleString()}
              </p>
              <div
                className={`flex items-center justify-center gap-1 text-xs font-medium mt-1 ${
                  crop.trending === "up" ? "text-green-600" : "text-red-600"
                }`}
              >
                {crop.trending === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {crop.priceChange > 0 ? "+" : ""}
                {crop.priceChange}%
              </div>
            </button>
          ))}
        </div>

        {/* Selected Crop Details */}
        {selectedCrop && (
          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden">
                  <img
                    src={selectedCrop.image || "/placeholder.svg"}
                    alt={selectedCrop.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {language === "en" ? selectedCrop.name : selectedCrop.nameTE}
                  </h2>
                  <div
                    className={`flex items-center gap-2 text-sm font-medium ${
                      selectedCrop.trending === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {selectedCrop.trending === "up" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {selectedCrop.priceChange > 0 ? "+" : ""}
                    {selectedCrop.priceChange}% {t.priceChange}
                  </div>
                </div>
              </div>
            </div>

            {/* Price Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 text-white">
                <p className="text-sm opacity-90">{t.currentPrice}</p>
                <p className="text-3xl font-bold">₹{selectedCrop.currentPrice.toLocaleString()}</p>
                <p className="text-sm opacity-90">{t.perQuintalShort}</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-4 text-white">
                <p className="text-sm opacity-90">{t.futurePrice} (Mar 2025)</p>
                <p className="text-3xl font-bold">₹{selectedCrop.futurePrice.toLocaleString()}</p>
                <p className="text-sm opacity-90">{t.perQuintalShort}</p>
              </div>
            </div>

            {/* Price Chart */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">{t.priceHistory}</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={combinedData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={selectedCrop.color} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={selectedCrop.color} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} tickFormatter={(value) => `₹${value}`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #E5E7EB",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                      formatter={(value) => [`₹${value}`, "Price"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke={selectedCrop.color}
                      strokeWidth={2}
                      fill="url(#colorPrice)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <span className="text-gray-600">Historical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedCrop.color }}></div>
                  <span className="text-gray-600">Forecast</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button className="flex-1 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all">
                <ShoppingCart className="w-5 h-5" />
                {t.buyNow}
              </button>
              <button
                onClick={() => handleSellNow(selectedCrop)}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
              >
                <DollarSign className="w-5 h-5" />
                {t.sellNow}
              </button>
            </div>
          </div>
        )}

        {/* Buyers List Modal */}
        {showingBuyers && selectedCropForSale && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Available Buyers</h2>
                  <p className="text-blue-100">Sell your {selectedCropForSale.name} to the best offer</p>
                </div>
                <button
                  onClick={() => setShowingBuyers(false)}
                  className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Buyers List */}
              <div className="p-6 space-y-4">
                {buyers.map((buyer) => (
                  <div key={buyer.id} className="border-2 border-gray-200 rounded-xl p-4 hover:border-blue-500 hover:bg-blue-50 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{buyer.name}</h3>
                        <p className="text-sm text-gray-600">{buyer.type}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-lg">
                        <span className="text-sm font-semibold text-gray-700">⭐ {buyer.rating}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-green-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600">Offered Price</p>
                        <p className="text-xl font-bold text-green-600">₹{buyer.offeredPrice}</p>
                        <p className="text-xs text-gray-600">per {selectedCropForSale.unit}</p>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600">Min. Quantity</p>
                        <p className="text-lg font-bold text-blue-600">{buyer.minQuantity}</p>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600">Contact</p>
                        <p className="text-sm font-semibold text-purple-600">{buyer.contact}</p>
                      </div>
                    </div>

                    <button className="w-full py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-all">
                      Select This Offer
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigateTo("dashboard")}
          className="w-full mt-6 py-4 rounded-xl border-2 border-green-500 text-green-600 font-semibold hover:bg-green-50 transition-all"
        >
          {t.back} to Dashboard
        </button>
      </main>
    </div>
  )
}
