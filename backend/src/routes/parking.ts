import { Router, Response } from 'express'
import { AuthenticatedRequest, requireAuth, requireRole } from '../middleware/auth'
import {
  getAllSpots,
  getSpot,
  updateSpotStatus,
  bookSpot,
  releaseSpot,
  getMyBooking,
  getOccupancyAnalytics,
  getOccupancySummary,
} from '../services/parking'
import { getIO } from '../socket'

const router = Router()

router.get('/spots', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  const spots = await getAllSpots()
  res.json(spots)
})

router.get('/spots/summary', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  const summary = await getOccupancySummary()
  res.json(summary)
})

router.get('/spots/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const spot = await getSpot(req.params.id as string)
  if (!spot) return res.status(404).json({ error: 'Spot not found' })
  res.json(spot)
})

router.put('/spots/:id', requireAuth, requireRole('officeManager', 'admin'), async (req: AuthenticatedRequest, res: Response) => {
  const { status, vehicleInfo } = req.body
  const spot = await updateSpotStatus(req.params.id as string, status, vehicleInfo)
  if (!spot) return res.status(404).json({ error: 'Spot not found' })
  getIO().emit('parking:updated', spot)
  res.json(spot)
})

router.post('/spots/:id/book', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const spot = await bookSpot(req.params.id as string, req.user!.id)
    if (!spot) return res.status(409).json({ error: 'Spot is not available' })
    getIO().emit('parking:booked', spot)
    res.json(spot)
  } catch (err: any) {
    if (err.message === 'EV_SPOT_REQUIRES_EV_VEHICLE') {
      return res.status(403).json({ error: 'EV spots require an EV vehicle on your profile' })
    }
    throw err
  }
})

router.post('/spots/:id/release', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const spot = await releaseSpot(req.params.id as string, req.user!.id)
  if (!spot) return res.status(404).json({ error: 'No booking found for this spot' })
  getIO().emit('parking:released', spot)
  res.json(spot)
})

router.get('/booking/mine', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const booking = await getMyBooking(req.user!.id)
  res.json(booking)
})

router.get('/analytics/occupancy', requireAuth, requireRole('officeManager', 'admin', 'sustainabilityTeam'), async (req: AuthenticatedRequest, res: Response) => {
  const days = parseInt(req.query.days as string, 10) || 30
  const data = await getOccupancyAnalytics(days)
  res.json(data)
})

router.get('/analytics/export', requireAuth, requireRole('officeManager', 'admin', 'sustainabilityTeam'), async (req: AuthenticatedRequest, res: Response) => {
  const days = parseInt(req.query.days as string, 10) || 30
  const data = await getOccupancyAnalytics(days)
  const csv = ['date,hour,events', ...data.map((r: any) => `${r.date},${r.hour},${r.events}`)].join('\n')
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', `attachment; filename=occupancy-${days}-days.csv`)
  res.send(csv)
})

export default router
