import { userShipments, trackingData, TrackingData } from '@/lib/data/tracking'

describe('Tracking Data', () => {
  describe('userShipments', () => {
    it('should have valid shipment structure', () => {
      expect(Array.isArray(userShipments)).toBe(true)
      expect(userShipments.length).toBeGreaterThan(0)

      const shipment = userShipments[0]
      expect(shipment).toHaveProperty('id')
      expect(shipment).toHaveProperty('name')
      expect(shipment).toHaveProperty('category')
      expect(shipment).toHaveProperty('image')
      expect(shipment).toHaveProperty('status')
      expect(shipment).toHaveProperty('trackingNumber')
    })

    it('should have valid tracking numbers', () => {
      userShipments.forEach(shipment => {
        expect(typeof shipment.trackingNumber).toBe('string')
        expect(shipment.trackingNumber.length).toBeGreaterThan(0)
      })
    })

    it('should have valid status values', () => {
      const validStatuses = ['Delivered', 'In Transit', 'Pending']
      userShipments.forEach(shipment => {
        expect(validStatuses).toContain(shipment.status)
      })
    })
  })

  describe('trackingData', () => {
    it('should have tracking data for all shipments', () => {
      userShipments.forEach(shipment => {
        expect(trackingData).toHaveProperty(shipment.trackingNumber)
      })
    })

    it('should have valid tracking data structure', () => {
      const trackingNumber = userShipments[0].trackingNumber
      const data = trackingData[trackingNumber]

      expect(data).toHaveProperty('trackingNumber')
      expect(data).toHaveProperty('status')
      expect(data).toHaveProperty('timeline')
      expect(data).toHaveProperty('estimatedDelivery')

      expect(Array.isArray(data.timeline)).toBe(true)
      expect(data.timeline.length).toBeGreaterThan(0)
    })

    it('should have valid timeline events', () => {
      const trackingNumber = userShipments[0].trackingNumber
      const data = trackingData[trackingNumber]

      data.timeline.forEach(event => {
        expect(event).toHaveProperty('id')
        expect(event).toHaveProperty('title')
        expect(event).toHaveProperty('description')
        expect(event).toHaveProperty('location')
        expect(event).toHaveProperty('timestamp')
        expect(event).toHaveProperty('status')

        const validStatuses = ['completed', 'current', 'pending']
        expect(validStatuses).toContain(event.status)
      })
    })

    it('should have only one current event per tracking', () => {
      Object.values(trackingData).forEach((data: TrackingData) => {
        const currentEvents = data.timeline.filter(event => event.status === 'current')
        expect(currentEvents.length).toBeLessThanOrEqual(1)
      })
    })

    it('should have chronological timeline', () => {
      Object.values(trackingData).forEach((data: TrackingData) => {
        const timestamps = data.timeline.map(event => new Date(event.timestamp).getTime())
        const sortedTimestamps = [...timestamps].sort((a, b) => a - b)
        expect(timestamps).toEqual(sortedTimestamps)
      })
    })
  })

  describe('Data consistency', () => {
    it('should have matching tracking numbers between shipments and tracking data', () => {
      const shipmentTrackingNumbers = userShipments.map(s => s.trackingNumber)
      const trackingDataKeys = Object.keys(trackingData)

      expect(shipmentTrackingNumbers.sort()).toEqual(trackingDataKeys.sort())
    })

    it('should have consistent status between shipment and tracking data', () => {
      userShipments.forEach(shipment => {
        const tracking = trackingData[shipment.trackingNumber]
        expect(tracking.status).toBe(shipment.status)
      })
    })
  })
})