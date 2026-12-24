import { describe, expect, it } from 'vitest'
import { canAccessNpos } from './access-policy'

describe('canAccessNpos', () => {
  it('denies anonymous actors', () => {
    expect(canAccessNpos(null)).toBe(false)
  })

  it('denies disabled accounts', () => {
    expect(canAccessNpos({ id: 'u1', active: false, roles: ['Founder'] })).toBe(false)
  })

  it('denies actors with no assigned role', () => {
    expect(canAccessNpos({ id: 'u2', active: true, roles: [] })).toBe(false)
  })

  it('allows an active actor with an explicitly recognised internal role', () => {
    expect(canAccessNpos({ id: 'u3', active: true, roles: ['Founder'] })).toBe(true)
  })

  it('does not trust an unrecognised role name', () => {
    expect(canAccessNpos({ id: 'u4', active: true, roles: ['SuperAdmin'] })).toBe(false)
  })
})
