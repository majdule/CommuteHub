import { Router, Response } from 'express'
import { AuthenticatedRequest, requireAuth } from '../middleware/auth'
import {
  getIndividualLeaderboard,
  getDepartmentLeaderboard,
  getUserRank,
} from '../services/leaderboard'
import { getAvailablePerks, redeemPerk, getUserRedemptions } from '../services/perks'

const router = Router()

router.get('/individual', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const limit = parseInt(req.query.limit as string, 10) || 50
  const [board, userRank] = await Promise.all([
    getIndividualLeaderboard(limit),
    getUserRank(req.user!.id),
  ])
  res.json({ board, userRank })
})

router.get('/department', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  const board = await getDepartmentLeaderboard()
  res.json(board)
})

router.get('/perks', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  const perks = await getAvailablePerks()
  res.json(perks)
})

router.post('/perks/redeem', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { perkName, pointsCost } = req.body
  const result = await redeemPerk(req.user!.id, perkName, pointsCost)
  if (!result.success) {
    return res.status(400).json({ error: result.error })
  }
  res.json({ success: true })
})

router.get('/perks/redemptions', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const redemptions = await getUserRedemptions(req.user!.id)
  res.json(redemptions)
})

export default router
