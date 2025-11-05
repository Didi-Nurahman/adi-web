'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import MainLayout from '@/components/layouts/MainLayout'
import { verifyToken } from '@/lib/auth'
import { userShipments, trackingData, TrackingData, ShipmentItem, TrackingEvent } from '@/lib/data/tracking'
import { Package, Truck, Warehouse, CheckCircle, Plane, MapPin, Clock } from 'lucide-react'

export default function TrackingPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedTrackingData, setSelectedTrackingData] = useState<TrackingData | null>(null)
  const [searchTrackingNumber, setSearchTrackingNumber] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [selectedShipment, setSelectedShipment] = useState<ShipmentItem | null>(null)
  const [userInfo, setUserInfo] = useState<{name?: string; email: string} | null>(null)


  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Get token from cookie (server-side check)
        const response = await fetch('/api/auth/verify', {
          method: 'GET',
          credentials: 'include' // Include cookies
        })

        if (response.ok) {
          const data = await response.json()
          setIsAuthenticated(true)
          setUserInfo(data.user)
        } else {
          router.push('/login')
          return
        }
      } catch (error) {
        console.error('Auth check failed:', error)
        router.push('/login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchTrackingNumber.trim()) return

    setIsSearching(true)

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const data = trackingData[searchTrackingNumber.trim()] || null
    if (data) {
      setSelectedTrackingData(data)
      // Find the corresponding shipment item
      const shipment = userShipments.find(s => s.trackingNumber === searchTrackingNumber.trim())
      setSelectedShipment(shipment || null)
    } else {
      setSelectedTrackingData(null)
      setSelectedShipment(null)
      alert('Nomor tracking tidak ditemukan')
    }

    setIsSearching(false)
  }

  const handleShipmentClick = (shipment: ShipmentItem) => {
    setSelectedShipment(shipment)
    setSelectedTrackingData(trackingData[shipment.trackingNumber] || null)
    setSearchTrackingNumber(shipment.trackingNumber)
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      })
    } catch (error) {
      console.error('Logout error:', error)
    }
    router.push('/login')
  }

  if (isLoading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </MainLayout>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect in useEffect
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-24">
        {/* Hero Section */}
        <section className="relative py-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
              Tracking <span className="text-secondary">Barang</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Pantau posisi barang Anda secara real-time dengan sistem tracking kami
            </p>

            {/* Welcome Message */}
            {userInfo && (
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-6 max-w-2xl mx-auto mb-8 animate-fade-in-down">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary">Selamat Datang, {userInfo.name || userInfo.email.split('@')[0]}!</h3>
                  </div>
                </div>
                <p className="text-sm text-gray-700">
                  Anda telah berhasil login ke sistem tracking Adi Pragata.
                  Pantau semua pengiriman Anda dengan mudah dan real-time.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Main Content - Combined Search/Shipments (33%) + Timeline (66%) */}
        <section className="py-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Side - Combined Search and Shipments (1/3 ≈ 33%) */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-lg p-8">
                  {/* Search Section - Top */}
                  <div className="mb-8 pb-8 border-b border-gray-200">
                    <div className="text-center mb-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-secondary mb-1">Cari Tracking</h3>
                      <p className="text-xs text-gray-600">Masukkan nomor resi</p>
                    </div>
                    <form onSubmit={handleSearch} className="space-y-3">
                      <input
                        type="text"
                        value={searchTrackingNumber}
                        onChange={(e) => setSearchTrackingNumber(e.target.value)}
                        placeholder="ADP001234567"
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 text-center font-mono text-sm"
                        required
                      />
                      <button
                        type="submit"
                        disabled={isSearching}
                        className="w-full bg-primary hover:bg-secondary text-white py-2 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center space-x-1"
                      >
                        {isSearching ? (
                          <>
                            <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Mencari...</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <span>Cari</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                  {/* My Shipments Section - Bottom */}
                  <div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {userShipments.map((shipment) => (
                        <button
                          key={shipment.id}
                          onClick={() => handleShipmentClick(shipment)}
                          className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-300 ${
                            selectedShipment?.id === shipment.id
                              ? 'border-primary bg-primary/5 shadow-md'
                              : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center space-x-2 mb-1">
                            <img
                              src={shipment.image}
                              alt={shipment.name}
                              className="w-8 h-8 rounded-lg object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-gray-900 truncate">{shipment.name}</p>
                              <p className="text-xs text-gray-500">{shipment.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              shipment.status === 'Delivered'
                                ? 'bg-green-100 text-green-800'
                                : shipment.status === 'In Transit'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {shipment.status}
                            </span>
                            <span className="text-xs text-gray-500 font-mono">{shipment.trackingNumber.slice(-6)}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Timeline Section (2/3 ≈ 66%) */}
              <div className="lg:col-span-2">
                {selectedTrackingData && selectedShipment ? (
                  <div className="bg-white rounded-lg shadow-lg p-8">
                    {/* Header with Product Info */}
                    <div className="text-center mb-8">
                      <div className="flex items-center justify-center space-x-4 mb-4">
                        <img
                          src={selectedShipment.image}
                          alt={selectedShipment.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h2 className="text-2xl font-bold text-primary">{selectedShipment.name}</h2>
                          <p className="text-gray-600">{selectedShipment.category}</p>
                        </div>
                      </div>
                      <p className="text-gray-600">Informasi lengkap pengiriman barang Anda</p>
                    </div>

                    {/* Timeline */}
                    <div>
                      <h3 className="text-xl font-semibold text-secondary mb-8 text-center">Riwayat Perjalanan</h3>
                      <div className="max-w-4xl mx-auto">
                        <div className="relative">
                          {/* Vertical Connecting Line - Left on mobile, center on desktop */}
                          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 sm:transform sm:-translate-x-1/2"></div>

                          <div className="space-y-8">
                            {selectedTrackingData.timeline.map((event, index) => (
                              <div key={event.id} className={`relative flex ${index % 2 === 0 ? 'justify-start' : 'justify-start sm:justify-end'} w-full`}>
                                {/* Timeline Dot - Positioned on the line, hidden on mobile */}
                                <div className={`absolute top-1/2 transform -translate-y-1/2 z-10 left-6 sm:left-1/2 sm:-translate-x-1/2 hidden sm:block`}>
                                  <div className={`w-6 h-6 rounded-full border-4 ${
                                    event.status === 'completed' ? 'border-green-500 bg-white' :
                                    event.status === 'current' ? 'border-orange-500 bg-white' :
                                    'border-gray-300 bg-white'
                                  }`}></div>
                                </div>

                                {/* Card */}
                                <div className={`w-full sm:w-1/2 ${index % 2 === 0 ? 'pr-8 sm:pr-8' : 'pl-8 sm:pl-8'}`}>
                                  <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:ring-2 hover:ring-primary/20">
                                    {/* Status Indicator */}
                                    <div className="flex items-center space-x-2 mb-3">
                                      <div className={`w-3 h-3 rounded-full ${
                                        event.status === 'completed' ? 'bg-green-500' :
                                        event.status === 'current' ? 'bg-orange-500' :
                                        'bg-gray-300'
                                      }`}></div>
                                      <span className={`text-xs px-2 py-1 rounded-full ${
                                        event.status === 'completed' ? 'bg-green-100 text-green-800' :
                                        event.status === 'current' ? 'bg-orange-100 text-orange-800' :
                                        'bg-gray-100 text-gray-600'
                                      }`}>
                                        {event.status === 'completed' ? 'Selesai' :
                                         event.status === 'current' ? 'Sedang Diproses' : 'Menunggu'}
                                      </span>
                                    </div>

                                    {/* Title */}
                                    <h4 className={`font-bold text-lg mb-3 ${
                                      event.status === 'completed' ? 'text-green-700' :
                                      event.status === 'current' ? 'text-orange-700' :
                                      'text-gray-600'
                                    }`}>
                                      {event.title}
                                    </h4>

                                    {/* Description */}
                                    <p className={`text-gray-700 mb-4 leading-relaxed ${
                                      event.status === 'pending' ? 'text-gray-500' : ''
                                    }`}>
                                      {event.description}
                                    </p>

                                    {/* Location */}
                                    <div className="text-sm text-gray-600 font-medium mb-2 flex items-center">
                                      <MapPin className="w-4 h-4 mr-1" />
                                      {event.location}
                                    </div>

                                    {/* Timestamp */}
                                    <div className="text-xs text-gray-500 font-mono flex items-center">
                                      <Clock className="w-4 h-4 mr-1" />
                                      {event.timestamp}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Details */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <h4 className="text-sm font-medium text-gray-700 mb-1">Nomor Resi</h4>
                        <p className="text-sm font-bold text-primary font-mono">{selectedTrackingData.trackingNumber}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <h4 className="text-sm font-medium text-gray-700 mb-1">Status</h4>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          selectedTrackingData.status === 'Delivered'
                            ? 'bg-green-100 text-green-800'
                            : selectedTrackingData.status === 'In Transit'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {selectedTrackingData.status}
                        </span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <h4 className="text-sm font-medium text-gray-700 mb-1">Estimasi Tiba</h4>
                        <p className="text-sm font-medium text-gray-900">{selectedTrackingData.estimatedDelivery}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">Pilih Barang untuk Tracking</h3>
                    <p className="text-gray-500">Klik salah satu barang di sebelah kiri untuk melihat detail tracking</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}