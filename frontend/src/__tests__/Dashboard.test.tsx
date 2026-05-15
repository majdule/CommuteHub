import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'

vi.mock('../services/socket', () => ({
  connectSocket: () => ({
    on: vi.fn(),
    off: vi.fn(),
  }),
}))

describe('Dashboard', () => {
  it('renders dashboard heading', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    )
    expect(screen.getByText('Dashboard')).toBeDefined()
  })
})
