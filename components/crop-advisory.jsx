"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import {
  Leaf,
  Globe,
  ArrowLeft,
  MapPin,
  Navigation,
  Pencil,
  Play,
  Square,
  Trash2,
  ChevronRight,
  CheckCircle2,
  Star,
  AlertTriangle,
  Calendar,
  Clock,
  Info,
} from "lucide-react"

export default function CropAdvisory({ t, language, toggleLanguage, navigateTo }) {
  const [step, setStep] = useState(1)
  const [showLocationModal, setShowLocationModal] = useState(true)
  const [userLocation, setUserLocation] = useState(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [polygonPoints, setPolygonPoints] = useState([])
  const [gpsPoints, setGpsPoints] = useState([])
  const [recordingTime, setRecordingTime] = useState(0)
  const [farmData, setFarmData] = useState({
    name: "",
    area: "",
    soilType: "",
    waterSource: "",
    modernIrrigation: "no",
    sowingDate: "",
    duration: "medium",
    season: "",
  })

  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const polygonLayerRef = useRef(null)
  const markersRef = useRef([])
  const watchIdRef = useRef(null)
  const recordingIntervalRef = useRef(null)

  // Initialize default sowing date
  useEffect(() => {
    const date = new Date()
    date.setDate(date.getDate() + 7)
    const formattedDate = date.toISOString().split("T")[0]
    setFarmData((prev) => ({ ...prev, sowingDate: formattedDate }))
  }, [])

  // Load Leaflet
  useEffect(() => {
    if (step === 2 && !mapLoaded) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      document.head.appendChild(link)

      const script = document.createElement("script")
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
      script.onload = () => {
        setMapLoaded(true)
      }
      document.body.appendChild(script)

      return () => {
        document.head.removeChild(link)
        document.body.removeChild(script)
      }
    }
  }, [step, mapLoaded])

  // Initialize map
  useEffect(() => {
    if (mapLoaded && mapRef.current && !mapInstanceRef.current && typeof window !== "undefined" && window.L) {
      const L = window.L
      const defaultCenter = userLocation || [17.385044, 78.486671]

      mapInstanceRef.current = L.map(mapRef.current).setView(defaultCenter, 15)

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(mapInstanceRef.current)

      if (userLocation) {
        const userIcon = L.divIcon({
          className: "custom-marker",
          html: '<div style="width: 16px; height: 16px; background: #3B82F6; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
          iconSize: [16, 16],
        })
        L.marker(userLocation, { icon: userIcon }).addTo(mapInstanceRef.current)
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [mapLoaded, userLocation])

  useEffect(() => {
    if (mapInstanceRef.current && window.L) {
      mapInstanceRef.current.off("click")
      if (isDrawing) {
        mapInstanceRef.current.on("click", (e) => {
          addPolygonPoint(e.latlng)
        })
      }
    }
  }, [isDrawing])

  const addPolygonPoint = useCallback((latlng) => {
    if (!window.L || !mapInstanceRef.current) return

    const L = window.L
    const newPoint = [latlng.lat, latlng.lng]

    setPolygonPoints((prev) => {
      const updated = [...prev, newPoint]

      // Clear existing markers and polygon
      markersRef.current.forEach((m) => m.remove())
      markersRef.current = []
      if (polygonLayerRef.current) {
        polygonLayerRef.current.remove()
      }

      updated.forEach((point, index) => {
        const marker = L.circleMarker(point, {
          radius: 18,
          fillColor: "#22c55e",
          color: "#ffffff",
          weight: 4,
          opacity: 1,
          fillOpacity: 1,
        }).addTo(mapInstanceRef.current).bindPopup(`Point ${index + 1}`, { offset: [0, -25] }).openPopup()

        // Add point number label
        const label = L.divIcon({
          className: "point-label",
          html: `<div style="background: #22c55e; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.4); cursor: pointer;">${index + 1}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        })
        const labelMarker = L.marker(point, { icon: label }).addTo(mapInstanceRef.current)
        markersRef.current.push(marker, labelMarker)
      })

      // Draw polygon if we have 3+ points
      if (updated.length >= 3) {
        polygonLayerRef.current = L.polygon(updated, {
          color: "#2D7C4C",
          fillColor: "#2D7C4C",
          fillOpacity: 0.3,
          weight: 3,
        }).addTo(mapInstanceRef.current)
      } else if (updated.length >= 2) {
        // Draw line if we have 2 points
        polygonLayerRef.current = L.polyline(updated, {
          color: "#2D7C4C",
          weight: 3,
        }).addTo(mapInstanceRef.current)
      }

      return updated
    })
  }, [])

  const handleLocationPermission = (allow) => {
    if (allow && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude])
          setShowLocationModal(false)
          setStep(2)
        },
        () => {
          setShowLocationModal(false)
          setStep(2)
        },
      )
    } else {
      setShowLocationModal(false)
      setStep(2)
    }
  }

  const startDrawing = () => {
    setIsDrawing(true)
    setPolygonPoints([])
    clearMap()
  }

  const finishDrawing = () => {
    setIsDrawing(false)
    if (polygonPoints.length >= 3) {
      const area = calculatePolygonArea(polygonPoints)
      setFarmData((prev) => ({ ...prev, area: area.toFixed(2) }))
    }
  }

  const startGPSRecording = () => {
    if (!navigator.geolocation) return

    setIsRecording(true)
    setGpsPoints([])
    setRecordingTime(0)

    recordingIntervalRef.current = setInterval(() => {
      setRecordingTime((prev) => prev + 1)
    }, 1000)

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const newPoint = [position.coords.latitude, position.coords.longitude]
        setGpsPoints((prev) => {
          const updated = [...prev, newPoint]

          if (window.L && mapInstanceRef.current) {
            const L = window.L

            markersRef.current.forEach((m) => m.remove())
            markersRef.current = []
            if (polygonLayerRef.current) {
              polygonLayerRef.current.remove()
            }

            if (updated.length >= 2) {
              polygonLayerRef.current = L.polyline(updated, {
                color: "#2196F3",
                weight: 4,
              }).addTo(mapInstanceRef.current)
            }

            const marker = L.circleMarker(newPoint, {
              radius: 12,
              fillColor: "#2196F3",
              color: "#FFFFFF",
              weight: 3,
              opacity: 1,
              fillOpacity: 1,
            }).addTo(mapInstanceRef.current)
            markersRef.current.push(marker)

            mapInstanceRef.current.setView(newPoint, 17)
          }

          return updated
        })
      },
      (error) => console.error("GPS Error:", error),
      { enableHighAccuracy: true, maximumAge: 1000, timeout: 5000 },
    )
  }

  const stopGPSRecording = () => {
    setIsRecording(false)

    if (watchIdRef.current) {
      navigator.geolocation.clearWatch(watchIdRef.current)
    }
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current)
    }

    if (gpsPoints.length >= 3) {
      const area = calculatePolygonArea(gpsPoints)
      setFarmData((prev) => ({ ...prev, area: area.toFixed(2) }))

      if (window.L && mapInstanceRef.current && polygonLayerRef.current) {
        polygonLayerRef.current.remove()
        polygonLayerRef.current = window.L.polygon(gpsPoints, {
          color: "#2D7C4C",
          fillColor: "#2D7C4C",
          fillOpacity: 0.3,
          weight: 3,
        }).addTo(mapInstanceRef.current)
      }
    }
  }

  const clearMap = () => {
    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []
    if (polygonLayerRef.current) {
      polygonLayerRef.current.remove()
      polygonLayerRef.current = null
    }
    setPolygonPoints([])
    setGpsPoints([])
    setFarmData((prev) => ({ ...prev, area: "" }))
  }

  const calculatePolygonArea = (points) => {
    if (points.length < 3) return 0

    let area = 0
    const n = points.length

    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      area += points[i][1] * points[j][0]
      area -= points[j][1] * points[i][0]
    }

    area = Math.abs(area) / 2
    return (area * 111320 * 111320 * Math.cos((points[0][0] * Math.PI) / 180)) / 10000
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const calculateHarvestDate = () => {
    if (!farmData.sowingDate) return ""
    const sowDate = new Date(farmData.sowingDate)
    const durationDays = farmData.duration === "short" ? 75 : farmData.duration === "medium" ? 120 : 180
    sowDate.setDate(sowDate.getDate() + durationDays)
    return sowDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
  }

  const cropRecommendations = [
    {
      name: t.rice,
      variety: t.riceVariety,
      localName: t.riceLocal,
      score: 92,
      badge: t.highlyRecommended,
      badgeColor: "from-yellow-400 to-amber-500",
      borderColor: "border-t-green-500",
      season: "Kharif (Jun-Oct)",
      duration: "120-150",
      waterNeed: t.high,
      temperature: "20-35°C",
      yield: "4-6 tonnes",
      price: "₹2,100-2,400",
      reasons: [t.reason1Rice, t.reason2Rice, t.reason3Rice, t.reason4Rice],
      subScores: { soil: 95, water: 90, weather: 88, market: 94 },
    },
    {
      name: t.maize,
      variety: t.maizeVariety,
      localName: t.maizeLocal,
      score: 82,
      badge: t.goodAlternative,
      badgeColor: "from-green-400 to-emerald-500",
      borderColor: "border-t-blue-500",
      season: "Kharif/Rabi",
      duration: "90-120",
      waterNeed: t.moderate,
      temperature: "18-27°C",
      yield: "5-8 tonnes",
      price: "₹1,800-2,200",
      reasons: [t.reason1Maize, t.reason2Maize, t.reason3Maize, t.reason4Maize],
      subScores: { soil: 85, water: 82, weather: 78, market: 84 },
    },
    {
      name: t.pulses,
      variety: t.pulsesVariety,
      localName: t.pulsesLocal,
      score: 70,
      badge: t.fallbackOption,
      badgeColor: "from-orange-400 to-red-500",
      borderColor: "border-t-orange-500",
      season: "Rabi (Nov-Mar)",
      duration: "60-90",
      waterNeed: t.low,
      temperature: "15-25°C",
      yield: "1-1.5 tonnes",
      price: "₹6,000-7,500",
      reasons: [t.reason1Pulses, t.reason2Pulses, t.reason3Pulses, t.reason4Pulses],
      subScores: { soil: 72, water: 75, weather: 68, market: 65 },
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => (step === 1 ? navigateTo("dashboard") : setStep((prev) => Math.max(1, prev - 1)))}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-lg font-bold text-gray-900">{t.cropAdvisory}</h1>
                <p className="text-xs text-gray-500">Step {step} of 4</p>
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

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    s < step
                      ? "bg-green-500 text-white"
                      : s === step
                        ? "bg-green-500 text-white ring-4 ring-green-100"
                        : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                {s < 4 && (
                  <div className={`flex-1 h-1 mx-2 rounded ${s < step ? "bg-green-500" : "bg-gray-200"}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Location Permission Modal */}
      {showLocationModal && step === 1 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 text-center mb-2">{t.locationPermission}</h2>
            <p className="text-gray-600 text-center text-sm mb-6">{t.locationDesc}</p>

            <div className="space-y-3 mb-6">
              {[t.benefit1, t.benefit2, t.benefit3, t.benefit4].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleLocationPermission(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                {t.skipForNow}
              </button>
              <button
                onClick={() => handleLocationPermission(true)}
                className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium hover:shadow-lg transition-all"
              >
                {t.allowLocation}
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Step 2: Map Interface */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">{t.mapYourFarm}</h2>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Map */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                <div ref={mapRef} className="h-[400px] lg:h-[500px] w-full" style={{ background: "#e5e7eb" }}>
                  {!mapLoaded && (
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-500">Loading map...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Controls */}
              <div className="space-y-4">
                {/* Polygon Tool */}
                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                      <Pencil className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{t.polygonTool}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{t.polygonDesc}</p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1 bg-gray-100 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-gray-900">{polygonPoints.length}</p>
                      <p className="text-xs text-gray-500">{t.points}</p>
                    </div>
                    <div className="flex-1 bg-gray-100 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-gray-900">{farmData.area || "0.00"}</p>
                      <p className="text-xs text-gray-500">{t.hectares}</p>
                    </div>
                  </div>

                  <button
                    onClick={isDrawing ? finishDrawing : startDrawing}
                    className={`w-full py-3 rounded-xl font-medium transition-all ${
                      isDrawing
                        ? "bg-orange-500 text-white hover:bg-orange-600"
                        : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg"
                    }`}
                  >
                    {isDrawing ? t.finishDrawing : t.startDrawing}
                  </button>
                </div>

                {/* GPS Tool */}
                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                      <Navigation className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{t.gpsTool}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{t.gpsDesc}</p>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-gray-100 rounded-lg p-3 text-center">
                      <p className="text-xl font-bold text-gray-900">{formatTime(recordingTime)}</p>
                      <p className="text-xs text-gray-500">{t.recording}</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 text-center">
                      <p className="text-xl font-bold text-gray-900">{gpsPoints.length}</p>
                      <p className="text-xs text-gray-500">{t.points}</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 text-center">
                      <p className="text-xl font-bold text-gray-900">{farmData.area || "0.00"}</p>
                      <p className="text-xs text-gray-500">{t.hectares}</p>
                    </div>
                  </div>

                  <button
                    onClick={isRecording ? stopGPSRecording : startGPSRecording}
                    className={`w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                      isRecording
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-gradient-to-r from-blue-500 to-cyan-600 text-white hover:shadow-lg"
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <Square className="w-4 h-4" />
                        {t.stopRecording}
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        {t.startRecording}
                      </>
                    )}
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={clearMap}
                    className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    {t.clearMap}
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!farmData.area}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t.continueWithFarm}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Video Reference */}
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-700">Reference Video Available</p>
                      <p className="text-xs text-blue-600 mt-1">
                        Watch the attached demo video to learn how to map your field using GPS traversal method.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Farm Information */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">{t.farmInformation}</h2>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Farm Details */}
              <div className="bg-white rounded-2xl p-6 shadow-lg space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.farmName}</label>
                  <input
                    type="text"
                    value={farmData.name}
                    onChange={(e) => setFarmData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder={t.farmNamePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.totalArea}</label>
                  <input
                    type="number"
                    value={farmData.area}
                    onChange={(e) => setFarmData((prev) => ({ ...prev, area: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors bg-green-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.soilType}</label>
                  <select
                    value={farmData.soilType}
                    onChange={(e) => setFarmData((prev) => ({ ...prev, soilType: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="">{t.selectSoilType}</option>
                    <option value="black">{t.blackSoil}</option>
                    <option value="red">{t.redSoil}</option>
                    <option value="alluvial">{t.alluvialSoil}</option>
                    <option value="loamy">{t.loamySoil}</option>
                    <option value="sandy">{t.sandySoil}</option>
                    <option value="clayey">{t.clayeySoil}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.waterSource}</label>
                  <select
                    value={farmData.waterSource}
                    onChange={(e) => setFarmData((prev) => ({ ...prev, waterSource: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="">{t.selectWaterSource}</option>
                    <option value="rainwater">{t.rainwater}</option>
                    <option value="well">{t.well}</option>
                    <option value="borewell">{t.borewell}</option>
                    <option value="canal">{t.canal}</option>
                    <option value="pond">{t.pond}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.modernIrrigation}</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="irrigation"
                        value="yes"
                        checked={farmData.modernIrrigation === "yes"}
                        onChange={(e) => setFarmData((prev) => ({ ...prev, modernIrrigation: e.target.value }))}
                        className="w-4 h-4 text-green-600 focus:ring-green-500"
                      />
                      <span className="text-gray-700">{t.yes}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="irrigation"
                        value="no"
                        checked={farmData.modernIrrigation === "no"}
                        onChange={(e) => setFarmData((prev) => ({ ...prev, modernIrrigation: e.target.value }))}
                        className="w-4 h-4 text-green-600 focus:ring-green-500"
                      />
                      <span className="text-gray-700">{t.no}</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Cultivation Timeline */}
              <div className="bg-white rounded-2xl p-6 shadow-lg space-y-5">
                <h3 className="text-lg font-semibold text-gray-900">{t.cultivationTimeline}</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.sowingDate}</label>
                  <input
                    type="date"
                    value={farmData.sowingDate}
                    onChange={(e) => setFarmData((prev) => ({ ...prev, sowingDate: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.durationPreference}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["short", "medium", "long"].map((dur) => (
                      <button
                        key={dur}
                        onClick={() => setFarmData((prev) => ({ ...prev, duration: dur }))}
                        className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${
                          farmData.duration === dur
                            ? "bg-green-500 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {dur === "short" ? t.shortDuration : dur === "medium" ? t.mediumDuration : t.longDuration}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.currentSeason}</label>
                  <select
                    value={farmData.season}
                    onChange={(e) => setFarmData((prev) => ({ ...prev, season: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="">{t.selectSeason}</option>
                    <option value="kharif">{t.kharif}</option>
                    <option value="rabi">{t.rabi}</option>
                    <option value="summer">{t.summer}</option>
                    <option value="zaid">{t.zaid}</option>
                  </select>
                </div>

                {/* Timeline Preview */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
                  <h4 className="font-medium text-green-800 mb-3">{t.estimatedTimeline}</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-green-600">{t.plantingDate}</p>
                        <p className="font-medium text-green-800">
                          {farmData.sowingDate
                            ? new Date(farmData.sowingDate).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "-"}
                        </p>
                      </div>
                    </div>
                    <div className="border-l-2 border-dashed border-green-300 h-6 ml-5"></div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-amber-600">{t.harvestDate}</p>
                        <p className="font-medium text-amber-800">{calculateHarvestDate() || "-"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(4)}
              disabled={!farmData.name || !farmData.soilType || !farmData.waterSource || !farmData.season}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t.getCropRecommendations}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Step 4: Crop Recommendations */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">{t.cropRecommendations}</h2>
              <p className="text-gray-600 mt-2">{t.basedOnAnalysis}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cropRecommendations.map((crop, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-t-4 ${crop.borderColor}`}
                >
                  {/* Badge */}
                  <div
                    className={`px-4 py-2 bg-gradient-to-r ${crop.badgeColor} text-white text-sm font-medium flex items-center gap-2`}
                  >
                    {index === 0 ? (
                      <Star className="w-4 h-4" />
                    ) : index === 1 ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <AlertTriangle className="w-4 h-4" />
                    )}
                    {crop.badge}
                  </div>

                  <div className="p-5">
                    {/* Crop Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${index === 0 ? "from-green-500 to-emerald-600" : index === 1 ? "from-blue-500 to-cyan-600" : "from-orange-500 to-amber-600"} flex items-center justify-center shadow-lg`}
                      >
                        <Leaf className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{crop.name}</h3>
                        <p className="text-sm text-gray-500">{crop.variety}</p>
                        <p className="text-xs text-green-600 font-medium">{crop.localName}</p>
                      </div>
                    </div>

                    {/* Suitability Score */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">{t.suitabilityScore}</span>
                        <span
                          className={`text-2xl font-bold ${index === 0 ? "text-green-600" : index === 1 ? "text-blue-600" : "text-orange-600"}`}
                        >
                          {crop.score}%
                        </span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${index === 0 ? "bg-gradient-to-r from-green-500 to-emerald-500" : index === 1 ? "bg-gradient-to-r from-blue-500 to-cyan-500" : "bg-gradient-to-r from-orange-500 to-amber-500"}`}
                          style={{ width: `${crop.score}%` }}
                        ></div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {Object.entries(crop.subScores).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <p className="text-xs text-gray-500 capitalize">{key}</p>
                            <p className="text-sm font-medium text-gray-700">{value}%</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{t.growingSeason}</span>
                        <span className="text-gray-900 font-medium">{crop.season}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{t.duration}</span>
                        <span className="text-gray-900 font-medium">
                          {crop.duration} {t.days}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{t.waterNeed}</span>
                        <span
                          className={`font-medium ${crop.waterNeed === t.high ? "text-blue-600" : crop.waterNeed === t.moderate ? "text-amber-600" : "text-green-600"}`}
                        >
                          {crop.waterNeed}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{t.temperature}</span>
                        <span className="text-gray-900 font-medium">{crop.temperature}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{t.expectedYield}</span>
                        <span className="text-gray-900 font-medium">
                          {crop.yield} {t.perHectare}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{t.marketPrice}</span>
                        <span className="text-green-600 font-medium">
                          {crop.price} {t.perQuintal}
                        </span>
                      </div>
                    </div>

                    {/* Why This Crop */}
                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">{t.whyThisCrop}</p>
                      <div className="space-y-2">
                        {crop.reasons.map((reason, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-xs text-gray-600">{reason}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <button className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors">
                        {t.viewFullGuide}
                      </button>
                      <button
                        className={`flex-1 py-2.5 rounded-xl text-white font-medium text-sm transition-all hover:shadow-lg ${index === 0 ? "bg-gradient-to-r from-green-500 to-emerald-600" : index === 1 ? "bg-gradient-to-r from-blue-500 to-cyan-600" : "bg-gradient-to-r from-orange-500 to-amber-600"}`}
                      >
                        {t.selectThisCrop}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigateTo("dashboard")}
              className="w-full py-4 rounded-xl border-2 border-green-500 text-green-600 font-semibold text-lg hover:bg-green-50 transition-colors"
            >
              {t.back} to Dashboard
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
