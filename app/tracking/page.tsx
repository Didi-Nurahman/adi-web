'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import MainLayout from '@/components/layouts/MainLayout'
import { verifyToken } from '@/lib/auth'

interface TrackingData {
  trackingNumber: string
  origin: string
  destination: string
  currentPosition: string
  status: 'In Transit' | 'Delivered' | 'Pending'
  estimatedDelivery: string
  lastUpdate: string
}

export default function TrackingPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [trackingData, setTrackingData] = useState<TrackingData | null>(null)
  const [searchTrackingNumber, setSearchTrackingNumber] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  // Dummy tracking data
  const dummyTrackingData: Record<string, TrackingData> = {
    'ADP001234567': {
      trackingNumber: 'ADP001234567',
      origin: 'Jakarta',
      destination: 'Surabaya',
      currentPosition: 'Surabaya Distribution Center',
      status: 'In Transit',
      estimatedDelivery: '2025-10-31',
      lastUpdate: '2025-10-30 14:30 WIB'
    },
    'ADP009876543': {
      trackingNumber: 'ADP009876543',
      origin: 'Bandung',
      destination: 'Medan',
      currentPosition: 'Medan Warehouse',
      status: 'Delivered',
      estimatedDelivery: '2025-10-29',
      lastUpdate: '2025-10-29 09:15 WIB'
    },
    'ADP005555666': {
      trackingNumber: 'ADP005555666',
      origin: 'Semarang',
      destination: 'Yogyakarta',
      currentPosition: 'Yogyakarta Transit Hub',
      status: 'Pending',
      estimatedDelivery: '2025-11-02',
      lastUpdate: '2025-10-30 08:45 WIB'
    }
  }

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Get token from cookie (server-side check)
        const response = await fetch('/api/auth/verify', {
          method: 'GET',
          credentials: 'include' // Include cookies
        })

        if (response.ok) {
          setIsAuthenticated(true)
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

    const data = dummyTrackingData[searchTrackingNumber.trim()]
    if (data) {
      setTrackingData(data)
    } else {
      setTrackingData(null)
      alert('Nomor tracking tidak ditemukan')
    }

    setIsSearching(false)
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
      <div className="min-h-screen bg-gray-50 py-36 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-primary">Tracking Barang</h1>
                <p className="text-gray-600 mt-2">Pantau posisi barang Anda secara real-time</p>
              </div>
            </div>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-secondary mb-4">Cari Tracking Number</h2>
            <form onSubmit={handleSearch} className="flex gap-4">
              <input
                type="text"
                value={searchTrackingNumber}
                onChange={(e) => setSearchTrackingNumber(e.target.value)}
                placeholder="Masukkan nomor tracking (contoh: ADP001234567)"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <button
                type="submit"
                disabled={isSearching}
                className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSearching ? 'Mencari...' : 'Cari'}
              </button>
            </form>
          </div>

          {/* Tracking Results */}
          {trackingData && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-secondary mb-6">Detail Tracking</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tracking Information */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Nomor Resi</label>
                    <p className="text-lg font-semibold text-primary">{trackingData.trackingNumber}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Asal Keberangkatan</label>
                    <p className="text-lg text-gray-900">{trackingData.origin}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Tujuan</label>
                    <p className="text-lg text-gray-900">{trackingData.destination}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Posisi Saat Ini</label>
                    <p className="text-lg text-gray-900">{trackingData.currentPosition}</p>
                  </div>
                </div>

                {/* Status Information */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      trackingData.status === 'Delivered'
                        ? 'bg-green-100 text-green-800'
                        : trackingData.status === 'In Transit'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {trackingData.status}
                    </span>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Estimasi Tiba</label>
                    <p className="text-lg text-gray-900">{trackingData.estimatedDelivery}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Update Terakhir</label>
                    <p className="text-lg text-gray-900">{trackingData.lastUpdate}</p>
                  </div>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-secondary mb-4">Riwayat Perjalanan</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="font-medium">Paket diterima di {trackingData.origin}</p>
                      <p className="text-sm text-gray-600">2025-10-28 10:00 WIB</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    <div>
                      <p className="font-medium">Paket dalam perjalanan ke {trackingData.destination}</p>
                      <p className="text-sm text-gray-600">2025-10-29 14:30 WIB</p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-4 ${trackingData.status === 'Delivered' ? 'opacity-100' : 'opacity-50'}`}>
                    <div className={`w-4 h-4 rounded-full ${trackingData.status === 'Delivered' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div>
                      <p className={`font-medium ${trackingData.status === 'Delivered' ? 'text-green-600' : 'text-gray-500'}`}>
                        {trackingData.status === 'Delivered' ? 'Paket telah diterima' : 'Paket sedang dikirim'}
                      </p>
                      <p className="text-sm text-gray-600">{trackingData.lastUpdate}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sample Tracking Numbers */}
          <div className="bg-white rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-secondary mb-4">Nomor Tracking Sample</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.keys(dummyTrackingData).map((trackingNum) => (
                <button
                  key={trackingNum}
                  onClick={() => setSearchTrackingNumber(trackingNum)}
                  className="text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-300"
                >
                  <p className="font-mono text-sm text-primary">{trackingNum}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {dummyTrackingData[trackingNum].origin} → {dummyTrackingData[trackingNum].destination}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}