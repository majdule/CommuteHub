import './RankBadge.css'

interface RankBadgeProps {
  rank: number | null | undefined
}

export default function RankBadge({ rank }: RankBadgeProps) {
  if (!rank) return null

  const getEmoji = (r: number) => {
    if (r === 1) return '🥇'
    if (r === 2) return '🥈'
    if (r === 3) return '🥉'
    return `#${r}`
  }

  return (
    <span className={`rank-badge rank-${rank > 3 ? 'other' : rank}`}>
      {getEmoji(rank)}
    </span>
  )
}
