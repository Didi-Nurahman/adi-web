export interface TrackingEvent {
  id: string
  title: string
  description: string
  location: string
  timestamp: string
  status: 'completed' | 'current' | 'pending'
}

export interface TrackingData {
  trackingNumber: string
  origin: string
  destination: string
  currentPosition: string
  status: 'In Transit' | 'Delivered' | 'Pending'
  estimatedDelivery: string
  lastUpdate: string
  timeline: TrackingEvent[]
}

export interface ShipmentItem {
  id: string
  name: string
  trackingNumber: string
  origin: string
  destination: string
  status: 'In Transit' | 'Delivered' | 'Pending'
  estimatedDelivery: string
  lastUpdate: string
  image: string
  category: string
}

// Dummy shipment data
export const userShipments: ShipmentItem[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    trackingNumber: 'ADP001234567',
    origin: 'Jakarta',
    destination: 'Surabaya',
    status: 'In Transit',
    estimatedDelivery: '2025-10-31',
    lastUpdate: '2025-10-30 14:30 WIB',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200&h=200&fit=crop',
    category: 'Elektronik'
  },
  {
    id: '2',
    name: 'MacBook Pro M3',
    trackingNumber: 'ADP009876543',
    origin: 'Bandung',
    destination: 'Medan',
    status: 'Delivered',
    estimatedDelivery: '2025-10-29',
    lastUpdate: '2025-10-29 09:15 WIB',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=200&h=200&fit=crop',
    category: 'Elektronik'
  },
  {
    id: '3',
    name: 'Nike Air Max 270',
    trackingNumber: 'ADP005555666',
    origin: 'Semarang',
    destination: 'Yogyakarta',
    status: 'Pending',
    estimatedDelivery: '2025-11-02',
    lastUpdate: '2025-10-30 08:45 WIB',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop',
    category: 'Fashion'
  },
  {
    id: '4',
    name: 'Coffee Maker Deluxe',
    trackingNumber: 'ADP007777888',
    origin: 'Surabaya',
    destination: 'Jakarta',
    status: 'In Transit',
    estimatedDelivery: '2025-11-01',
    lastUpdate: '2025-10-30 16:20 WIB',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop',
    category: 'Elektronik'
  },
  {
    id: '5',
    name: 'Levi\'s Denim Jacket',
    trackingNumber: 'ADP003333444',
    origin: 'Yogyakarta',
    destination: 'Bandung',
    status: 'Delivered',
    estimatedDelivery: '2025-10-28',
    lastUpdate: '2025-10-28 11:45 WIB',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=200&fit=crop',
    category: 'Fashion'
  }
]

// Dynamic tracking data with different timelines for each shipment
export const trackingData: Record<string, TrackingData> = {
  'ADP001234567': {
    trackingNumber: 'ADP001234567',
    origin: 'Jakarta',
    destination: 'Surabaya',
    currentPosition: 'Surabaya Distribution Center',
    status: 'In Transit',
    estimatedDelivery: '2025-10-31',
    lastUpdate: '2025-10-30 14:30 WIB',
    timeline: [
      {
        id: '1',
        title: 'Paket Diterima',
        description: 'Paket telah diterima di gudang Jakarta Pusat',
        location: 'Jakarta Pusat',
        timestamp: '2025-10-28 10:00 WIB',
        status: 'completed'
      },
      {
        id: '2',
        title: 'Pemrosesan Awal',
        description: 'Paket sedang diproses untuk pengiriman',
        location: 'Jakarta Sorting Center',
        timestamp: '2025-10-28 14:30 WIB',
        status: 'completed'
      },
      {
        id: '3',
        title: 'Dalam Perjalanan',
        description: 'Paket sedang dalam perjalanan menuju Surabaya',
        location: 'En Route to Surabaya',
        timestamp: '2025-10-29 08:15 WIB',
        status: 'completed'
      },
      {
        id: '4',
        title: 'Tiba di Transit Hub',
        description: 'Paket telah tiba di Surabaya Distribution Center',
        location: 'Surabaya Distribution Center',
        timestamp: '2025-10-30 14:30 WIB',
        status: 'current'
      },
      {
        id: '5',
        title: 'Pengiriman ke Tujuan',
        description: 'Paket sedang dalam proses pengiriman ke alamat tujuan',
        location: 'Surabaya',
        timestamp: '2025-10-31 (Estimasi)',
        status: 'pending'
      }
    ]
  },
  'ADP009876543': {
    trackingNumber: 'ADP009876543',
    origin: 'Bandung',
    destination: 'Medan',
    currentPosition: 'Medan',
    status: 'Delivered',
    estimatedDelivery: '2025-10-29',
    lastUpdate: '2025-10-29 09:15 WIB',
    timeline: [
      {
        id: '1',
        title: 'Paket Diterima',
        description: 'Paket telah diterima di gudang Bandung',
        location: 'Bandung',
        timestamp: '2025-10-26 09:00 WIB',
        status: 'completed'
      },
      {
        id: '2',
        title: 'Quality Check',
        description: 'Paket sedang diperiksa kualitasnya',
        location: 'Bandung QC Center',
        timestamp: '2025-10-26 11:30 WIB',
        status: 'completed'
      },
      {
        id: '3',
        title: 'Pengemasan Ulang',
        description: 'Paket dikemas ulang untuk pengiriman jarak jauh',
        location: 'Bandung Packaging',
        timestamp: '2025-10-27 08:45 WIB',
        status: 'completed'
      },
      {
        id: '4',
        title: 'Dalam Perjalanan',
        description: 'Paket dalam perjalanan ke Medan via udara',
        location: 'Flight ADP-202',
        timestamp: '2025-10-27 14:20 WIB',
        status: 'completed'
      },
      {
        id: '5',
        title: 'Tiba di Medan Hub',
        description: 'Paket telah tiba di Medan Distribution Hub',
        location: 'Medan Hub',
        timestamp: '2025-10-28 06:30 WIB',
        status: 'completed'
      },
      {
        id: '6',
        title: 'Pengiriman Lokal',
        description: 'Paket sedang dikirim ke alamat tujuan',
        location: 'Medan Local Delivery',
        timestamp: '2025-10-28 14:45 WIB',
        status: 'completed'
      },
      {
        id: '7',
        title: 'Paket Diterima',
        description: 'Paket telah diterima oleh penerima',
        location: 'Medan',
        timestamp: '2025-10-29 09:15 WIB',
        status: 'completed'
      }
    ]
  },
  'ADP005555666': {
    trackingNumber: 'ADP005555666',
    origin: 'Semarang',
    destination: 'Yogyakarta',
    currentPosition: 'Semarang Warehouse',
    status: 'Pending',
    estimatedDelivery: '2025-11-02',
    lastUpdate: '2025-10-30 08:45 WIB',
    timeline: [
      {
        id: '1',
        title: 'Paket Diterima',
        description: 'Paket telah diterima di gudang Semarang',
        location: 'Semarang',
        timestamp: '2025-10-30 08:45 WIB',
        status: 'current'
      },
      {
        id: '2',
        title: 'Menunggu Pemrosesan',
        description: 'Paket menunggu jadwal pengiriman berikutnya',
        location: 'Semarang Warehouse',
        timestamp: '2025-11-01 (Estimasi)',
        status: 'pending'
      },
      {
        id: '3',
        title: 'Dalam Perjalanan',
        description: 'Paket akan dikirim ke Yogyakarta',
        location: 'En Route to Yogyakarta',
        timestamp: '2025-11-02 (Estimasi)',
        status: 'pending'
      }
    ]
  },
  'ADP007777888': {
    trackingNumber: 'ADP007777888',
    origin: 'Surabaya',
    destination: 'Jakarta',
    currentPosition: 'Jakarta Transit Hub',
    status: 'In Transit',
    estimatedDelivery: '2025-11-01',
    lastUpdate: '2025-10-30 16:20 WIB',
    timeline: [
      {
        id: '1',
        title: 'Paket Diterima',
        description: 'Paket telah diterima di gudang Surabaya',
        location: 'Surabaya',
        timestamp: '2025-10-29 10:30 WIB',
        status: 'completed'
      },
      {
        id: '2',
        title: 'Pemrosesan Cepat',
        description: 'Paket diprioritaskan untuk pengiriman express',
        location: 'Surabaya Express Center',
        timestamp: '2025-10-29 13:15 WIB',
        status: 'completed'
      },
      {
        id: '3',
        title: 'Keberangkatan',
        description: 'Paket telah berangkat menuju Jakarta',
        location: 'Flight ADP-305',
        timestamp: '2025-10-30 06:45 WIB',
        status: 'completed'
      },
      {
        id: '4',
        title: 'Tiba di Jakarta',
        description: 'Paket telah tiba di Jakarta Transit Hub',
        location: 'Jakarta Transit Hub',
        timestamp: '2025-10-30 16:20 WIB',
        status: 'current'
      },
      {
        id: '5',
        title: 'Pengiriman Terakhir',
        description: 'Paket akan dikirim ke alamat tujuan akhir',
        location: 'Jakarta',
        timestamp: '2025-11-01 (Estimasi)',
        status: 'pending'
      }
    ]
  },
  'ADP003333444': {
    trackingNumber: 'ADP003333444',
    origin: 'Yogyakarta',
    destination: 'Bandung',
    currentPosition: 'Bandung',
    status: 'Delivered',
    estimatedDelivery: '2025-10-28',
    lastUpdate: '2025-10-28 11:45 WIB',
    timeline: [
      {
        id: '1',
        title: 'Paket Diterima',
        description: 'Paket telah diterima di counter Yogyakarta',
        location: 'Yogyakarta',
        timestamp: '2025-10-26 14:20 WIB',
        status: 'completed'
      },
      {
        id: '2',
        title: 'Sorting & Labeling',
        description: 'Paket sedang disortir dan diberi label',
        location: 'Yogyakarta Sorting',
        timestamp: '2025-10-26 16:00 WIB',
        status: 'completed'
      },
      {
        id: '3',
        title: 'Transport Darat',
        description: 'Paket dikirim via transport darat ke Bandung',
        location: 'Highway Transport',
        timestamp: '2025-10-27 08:30 WIB',
        status: 'completed'
      },
      {
        id: '4',
        title: 'Tiba di Bandung',
        description: 'Paket telah tiba di gudang Bandung',
        location: 'Bandung Warehouse',
        timestamp: '2025-10-27 14:45 WIB',
        status: 'completed'
      },
      {
        id: '5',
        title: 'Quality Inspection',
        description: 'Paket diperiksa kondisinya sebelum pengiriman',
        location: 'Bandung QC',
        timestamp: '2025-10-28 09:30 WIB',
        status: 'completed'
      },
      {
        id: '6',
        title: 'Out for Delivery',
        description: 'Paket sedang dalam perjalanan ke alamat tujuan',
        location: 'Bandung Local',
        timestamp: '2025-10-28 10:15 WIB',
        status: 'completed'
      },
      {
        id: '7',
        title: 'Delivered',
        description: 'Paket telah berhasil diterima oleh penerima',
        location: 'Bandung',
        timestamp: '2025-10-28 11:45 WIB',
        status: 'completed'
      }
    ]
  }
}