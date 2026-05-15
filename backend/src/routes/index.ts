import { Router } from 'express'
import profileRoutes from './profile'
import rideRoutes from './rides'
import parkingRoutes from './parking'
import leaderboardRoutes from './leaderboard'

const router = Router()

router.use('/profile', profileRoutes)
router.use('/rides', rideRoutes)
router.use('/parking', parkingRoutes)
router.use('/leaderboard', leaderboardRoutes)

export default router
