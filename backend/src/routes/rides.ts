import { Router, Response } from 'express'
import { AuthenticatedRequest, requireAuth } from '../middleware/auth'
import {
  createRideOffer,
  searchRideOffers,
  getRideOffer,
  updateRideOffer,
  cancelRideOffer,
  createRideRequest,
  updateRideRequestStatus,
} from '../services/rides'
import { getIO } from '../socket'

const router = Router()

router.post('/offers', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { origin, destination, departureTime, availableSeats, preferences } = req.body
  const offer = await createRideOffer(req.user!.id, {
    origin, destination, departureTime, availableSeats, preferences,
  })
  getIO().emit('ride:created', offer)
  res.status(201).json(offer)
})

router.get('/offers', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { date, evOnly, quietRide, petFriendly } = req.query
  const offers = await searchRideOffers({
    date: date as string | undefined,
    preferences: {
      evOnly: evOnly === 'true',
      quietRide: quietRide === 'true',
      petFriendly: petFriendly === 'true',
    },
  })
  res.json(offers)
})

router.get('/offers/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const offer = await getRideOffer(req.params.id as string)
  if (!offer) return res.status(404).json({ error: 'Ride offer not found' })
  res.json(offer)
})

router.put('/offers/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { origin, destination, departureTime, availableSeats, preferences } = req.body
  const offer = await updateRideOffer(req.params.id as string, req.user!.id, {
    origin, destination, departureTime, availableSeats, preferences,
  })
  if (!offer) return res.status(404).json({ error: 'Ride offer not found' })
  getIO().emit('ride:updated', offer)
  res.json(offer)
})

router.delete('/offers/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const cancelled = await cancelRideOffer(req.params.id as string, req.user!.id)
  if (!cancelled) return res.status(404).json({ error: 'Ride offer not found' })
  getIO().emit('ride:cancelled', { id: req.params.id as string })
  res.status(204).send()
})

router.post('/requests', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { rideOfferId } = req.body
  const request = await createRideRequest(rideOfferId, req.user!.id)
  getIO().emit('request:created', request)
  res.status(201).json(request)
})

router.put('/requests/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { status } = req.body
  if (!['accepted', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' })
  }
  const request = await updateRideRequestStatus(req.params.id as string, status)
  if (!request) return res.status(404).json({ error: 'Ride request not found' })
  getIO().emit(`request:${status}`, request)
  res.json(request)
})

export default router
