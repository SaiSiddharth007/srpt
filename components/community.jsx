"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, MapPin, Phone, MessageSquare, TrendingUp, AlertCircle, Globe } from "lucide-react"

export default function Community({ t, language, toggleLanguage, navigateTo }) {
  const [locationPermission, setLocationPermission] = useState(false)
  const [userLocation, setUserLocation] = useState(null)
  const [tab, setTab] = useState("markets")

  // Nearby markets and farmer help centers (within 30km priority)
  const nearbyMarkets = [
    {
      id: 1,
      name: "Begumpet Farmers Market",
      distance: 3.2,
      weeklyDays: "Tuesday, Friday, Sunday",
      type: "weekly_bazar",
      products: "All vegetables, grains, spices",
      avgPrice: "15-40/kg",
    },
    {
      id: 2,
      name: "Kukatpally Agricultural Hub",
      distance: 5.8,
      weeklyDays: "Monday, Wednesday, Saturday",
      type: "wholesale",
      products: "Wholesale grains, cotton, oil seeds",
      avgPrice: "Market rate",
    },
    {
      id: 3,
      name: "Secunderabad Mandai Market",
      distance: 8.4,
      weeklyDays: "Daily",
      type: "daily_market",
      products: "Fruits, vegetables, dairy",
      avgPrice: "20-50/kg",
    },
    {
      id: 4,
      name: "Tarnaka Horticultural Market",
      distance: 12.1,
      weeklyDays: "Tuesday, Thursday, Saturday",
      type: "specialized",
      products: "Flowers, herbs, organic produce",
      avgPrice: "25-60/kg",
    },
    {
      id: 5,
      name: "Lingampalli Green Market",
      distance: 18.6,
      weeklyDays: "Monday, Wednesday, Friday",
      type: "weekly_bazar",
      products: "Seasonal vegetables, pulses",
      avgPrice: "18-35/kg",
    },
  ]

  const farmerHelpCenters = [
    {
      id: 1,
      name: "Central Farmer Advisory Center",
      distance: 2.5,
      phone: "+91 40 2340 2080",
      sms: "9490920645",
      availability: "9 AM - 6 PM",
      services: "Crop selection, soil testing, weather advisory",
    },
    {
      id: 2,
      name: "Hyderabad District Agricultural Office",
      distance: 4.2,
      phone: "+91 40 2325 1234",
      sms: "9550853472",
      availability: "8 AM - 5 PM",
      services: "Government schemes, subsidies, crop insurance",
    },
    {
      id: 3,
      name: "ICRISAT Regional Center",
      distance: 8.9,
      phone: "+91 40 3071 3071",
      sms: "9490920645",
      availability: "9 AM - 5 PM",
      services: "Research, new varieties, advanced techniques",
    },
    {
      id: 4,
      name: "Telangana Agricultural University",
      distance: 14.5,
      phone: "+91 40 2458 8000",
      sms: "9550853472",
      availability: "8 AM - 4 PM",
      services: "Training, certification, expert consultation",
    },
    {
      id: 5,
      name: "Local Gram Panchayat Office",
      distance: 1.8,
      phone: "+91 9490920645",
      sms: "9490920645",
      availability: "10 AM - 2 PM",
      services: "Local support, verification, documentation",
    },
  ]

  const bulkBidders = [
    {
      id: 1,
      buyerName: "Hotel Grand Hyatt",
      cropNeeded: "Tomato, Onion, Spinach",
      quantity: "500 kg/week",
      basePrice: "18/kg",
      minBid: "15/kg",
      quality: "A+ Grade",
      image: "🏨",
    },
    {
      id: 2,
      buyerName: "ITC Agri Supply Chain",
      cropNeeded: "Cotton, Soybean",
      quantity: "2000 kg/month",
      basePrice: "45/kg",
      minBid: "42/kg",
      quality: "Commercial",
      image: "🏢",
    },
    {
      id: 3,
      buyerName: "Dominos Pizza India",
      cropNeeded: "Peppers, Mushroom, Lettuce",
      quantity: "100 kg/week",
      basePrice: "25/kg",
      minBid: "22/kg",
      quality: "Premium Grade",
      image: "🍕",
    },
    {
      id: 4,
      buyerName: "Everest Spices Pvt Ltd",
      cropNeeded: "Turmeric, Red Chilli, Coriander",
      quantity: "1500 kg/month",
      basePrice: "55/kg",
      minBid: "50/kg",
      quality: "Export Quality",
      image: "🌶️",
    },
    {
      id: 5,
      buyerName: "Dairy Cooperative Ltd",
      cropNeeded: "Silage, Fodder, Green Grass",
      quantity: "5000 kg/week",
      basePrice: "8/kg",
      minBid: "7/kg",
      quality: "Nutritious Grade",
      image: "🐄",
    },
  ]

  const requestLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
          setLocationPermission(true)
        },
        () => {
          alert("Location access denied. Using default location.")
          setUserLocation({ lat: 17.385044, lng: 78.486671 })
          setLocationPermission(true)
        }
      )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigateTo("dashboard")}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="text-lg font-bold text-gray-900">Farming Community</h1>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Location Permission Modal */}
        {!locationPermission && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 flex items-center gap-4">
            <MapPin className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900">Enable Location Services</h3>
              <p className="text-sm text-blue-700 mt-1">
                We need your location to show nearby farming markets and help centers
              </p>
            </div>
            <button
              onClick={requestLocation}
              className="flex-shrink-0 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              Enable
            </button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setTab("markets")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              tab === "markets"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Nearby Markets
          </button>
          <button
            onClick={() => setTab("bidding")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              tab === "bidding"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Bulk Bidding
          </button>
          <button
            onClick={() => setTab("sms")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              tab === "sms"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            SMS Support
          </button>
        </div>

        {/* Nearby Markets Tab */}
        {tab === "markets" && (
          <div className="space-y-4">
            {locationPermission && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-green-900">Pro Tip</p>
                  <p className="text-sm text-green-700">
                    Sell directly to these markets without middlemen. Better prices guaranteed!
                  </p>
                </div>
              </div>
            )}
            <div className="space-y-3">
              {nearbyMarkets.map((market) => (
                <div key={market.id} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900">{market.name}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-4 h-4 text-red-500" />
                        <span className="text-sm text-gray-600">{market.distance} km away</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      {market.type === "daily_market" && "Daily"}
                      {market.type === "weekly_bazar" && "Weekly"}
                      {market.type === "wholesale" && "Wholesale"}
                      {market.type === "specialized" && "Specialized"}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">
                      <span className="font-medium">Days:</span> {market.weeklyDays}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Products:</span> {market.products}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Avg Price:</span> {market.avgPrice}
                    </p>
                  </div>
                  <button className="w-full mt-4 px-4 py-2 rounded-lg bg-green-500 text-white font-medium hover:bg-green-600 transition-colors">
                    Get Directions
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bulk Bidding Tab */}
        {tab === "bidding" && (
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-orange-900">Bidding System</p>
                <p className="text-sm text-orange-700">Bid your harvest to buyers. Lowest bid wins the contract!</p>
              </div>
            </div>
            <div className="space-y-3">
              {bulkBidders.map((bidder) => (
                <div key={bidder.id} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{bidder.image}</div>
                      <div>
                        <h3 className="font-bold text-gray-900">{bidder.buyerName}</h3>
                        <p className="text-xs text-gray-500 mt-1">Quality: {bidder.quality}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm mb-4">
                    <p className="text-gray-700">
                      <span className="font-medium">Needs:</span> {bidder.cropNeeded}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Quantity:</span> {bidder.quantity}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Base Price:</span> ₹{bidder.basePrice}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Minimum Bid:</span> ₹{bidder.minBid}
                    </p>
                  </div>
                  <button className="w-full px-4 py-2 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 transition-colors">
                    Place Your Bid
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SMS Support Tab */}
        {tab === "sms" && (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-purple-900">SMS Farmer Support</p>
                <p className="text-sm text-purple-700">
                  Call or SMS your location to the nearest help center to get crop recommendations
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-sm font-medium text-yellow-900">How it works:</p>
              <ul className="text-sm text-yellow-800 mt-2 space-y-1 list-disc list-inside">
                <li>Call or SMS your location and current crops</li>
                <li>Farmer help center staff will use TerraTech to analyze your farm</li>
                <li>Receive personalized crop recommendations via SMS/Call</li>
                <li>Access to government schemes and subsidies</li>
              </ul>
            </div>

            <p className="font-semibold text-gray-900 mt-6">Farmer Help Centers (Priority: Within 30 KM)</p>
            <div className="space-y-3">
              {farmerHelpCenters
                .sort((a, b) => a.distance - b.distance)
                .map((center) => (
                  <div key={center.id} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900">{center.name}</h3>
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin className="w-4 h-4 text-red-500" />
                          <span className="text-sm text-gray-600">{center.distance} km away</span>
                        </div>
                      </div>
                      {center.distance <= 30 && (
                        <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                          PRIORITY
                        </span>
                      )}
                    </div>
                    <div className="space-y-2 text-sm mb-4">
                      <p className="text-gray-700">
                        <span className="font-medium">Call:</span>{" "}
                        <a href={`tel:${center.phone}`} className="text-blue-600 hover:underline">
                          {center.phone}
                        </a>
                      </p>
                      <p className="text-gray-700">
                        <span className="font-medium">SMS:</span>{" "}
                        <a href={`sms:${center.sms}`} className="text-blue-600 hover:underline">
                          {center.sms}
                        </a>
                      </p>
                      <p className="text-gray-700">
                        <span className="font-medium">Availability:</span> {center.availability}
                      </p>
                      <p className="text-gray-700">
                        <span className="font-medium">Services:</span> {center.services}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={`tel:${center.phone}`}
                        className="flex-1 px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors text-center"
                      >
                        <Phone className="w-4 h-4 inline mr-2" />
                        Call
                      </a>
                      <a
                        href={`sms:${center.sms}`}
                        className="flex-1 px-4 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors text-center"
                      >
                        <MessageSquare className="w-4 h-4 inline mr-2" />
                        SMS
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
