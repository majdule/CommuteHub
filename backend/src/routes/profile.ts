import { Router, Response } from 'express'
import { AuthenticatedRequest, requireAuth } from '../middleware/auth'
import { getProfile, updateProfile } from '../services/profile'
import { getVehicles, getVehicle, createVehicle, updateVehicle, deleteVehicle } from '../services/vehicles'
import { getSustainability } from '../services/sustainability'

const router = Router()

router.get('/', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const profile = await getProfile(req.user!.id)
  if (!profile) return res.status(404).json({ error: 'Profile not found' })
  res.json(profile)
})

router.put('/', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { name, department, homeLocation, officeHours } = req.body
  const profile = await updateProfile(req.user!.id, { name, department, homeLocation, officeHours })
  res.json(profile)
})

router.get('/vehicles', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const vehicles = await getVehicles(req.user!.id)
  res.json(vehicles)
})

router.post('/vehicles', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { make, model, licensePlate, color, capacity, isEV } = req.body
  const vehicle = await createVehicle(req.user!.id, { make, model, licensePlate, color, capacity, isEV })
  res.status(201).json(vehicle)
})

router.get('/vehicles/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const vehicle = await getVehicle(req.params.id as string, req.user!.id)
  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' })
  res.json(vehicle)
})

router.put('/vehicles/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { make, model, licensePlate, color, capacity, isEV } = req.body
  const vehicle = await updateVehicle(req.params.id as string, req.user!.id, { make, model, licensePlate, color, capacity, isEV })
  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' })
  res.json(vehicle)
})

router.delete('/vehicles/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const deleted = await deleteVehicle(req.params.id as string, req.user!.id)
  if (!deleted) return res.status(404).json({ error: 'Vehicle not found' })
  res.status(204).send()
})

router.get('/sustainability', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const data = await getSustainability(req.user!.id)
  res.json(data)
})

export default router
