import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import RankBadge from '../components/RankBadge'

describe('RankBadge', () => {
  it('renders nothing when rank is null', () => {
    const { container } = render(<RankBadge rank={null} />)
    expect(container.innerHTML).toBe('')
  })

  it('renders medal for rank 1', () => {
    render(<RankBadge rank={1} />)
    expect(screen.getByText('🥇')).toBeDefined()
  })

  it('renders medal for rank 3', () => {
    render(<RankBadge rank={3} />)
    expect(screen.getByText('🥉')).toBeDefined()
  })

  it('renders number for rank > 3', () => {
    render(<RankBadge rank={5} />)
    expect(screen.getByText('#5')).toBeDefined()
  })
})
