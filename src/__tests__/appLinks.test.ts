import { describe, expect, it } from 'vitest'

import { APPLE_TEAM_ID, ONLINE_GAMES, type OnlineGame, TASTIC_GAMES } from '~/constants/site'
import { appleAppSiteAssociation, assetLinks, browserJoinPath, inviteCode, invitePath } from '~/utils/appLinks'
import { inviteRoutes, vercelRoutes } from '~/utils/vercelRoutes'

const hexfleet = ONLINE_GAMES.find((g) => g.slug === 'hexfleet') as OnlineGame

describe('invite links', () => {
  it("opens each online game's invite links in its iOS app, and nothing else on the site", () => {
    const aasa = appleAppSiteAssociation([hexfleet])
    expect(aasa.applinks.details).toEqual([{ appIDs: [`${APPLE_TEAM_ID}.com.jayrdeaton.HexFleet`], components: [{ '/': '/hexfleet/join/*', comment: 'HexFleet invites' }] }])
  })

  it('lists an Android app only once its signing keys are known', () => {
    expect(assetLinks([{ ...hexfleet, androidFingerprints: [] }])).toEqual([])
    const fingerprint = 'AB:CD'
    expect(assetLinks([{ ...hexfleet, androidFingerprints: [fingerprint] }])).toEqual([{ relation: ['delegate_permission/common.handle_all_urls'], target: { namespace: 'android_app', package_name: 'com.jayrdeaton.HexFleet', sha256_cert_fingerprints: [fingerprint] } }])
  })

  it("gives every Android app's keys as Play Console shows them: 32 upper-case hex pairs", () => {
    for (const game of ONLINE_GAMES) for (const fingerprint of game.androidFingerprints) expect(fingerprint).toMatch(/^[0-9A-F]{2}(:[0-9A-F]{2}){31}$/)
    expect(assetLinks([hexfleet])[0]?.target.sha256_cert_fingerprints).toHaveLength(2)
  })

  it('shows every invite the one prerendered page, ahead of the game proxies', () => {
    const routes = [...inviteRoutes(ONLINE_GAMES), ...vercelRoutes(TASTIC_GAMES)]
    const first = (path: string) => routes.find((r) => new RegExp(r.src).test(path))
    expect(first('/hexfleet/join/K7Q2PX')).toEqual({ src: expect.any(String), dest: invitePath('hexfleet') })
    expect(first('/hexfleet/join/K7Q2PX/')).toMatchObject({ dest: '/hexfleet/join' })
    // The page's own address stays here too, and anything deeper is the game's
    expect(first('/hexfleet/join')).toMatchObject({ dest: '/hexfleet/join' })
    expect(first('/hexfleet/join/K7Q2PX/more')).toMatchObject({ dest: expect.stringContaining('/hexfleet/$1') })
  })

  it("joins from the browser on the game's own Online screen, which no invite route catches", () => {
    expect(browserJoinPath('hexfleet', 'K7Q2PX')).toBe('/hexfleet/online?code=K7Q2PX')
    const routes = [...inviteRoutes(ONLINE_GAMES), ...vercelRoutes(TASTIC_GAMES)]
    expect(routes.find((r) => new RegExp(r.src).test('/hexfleet/online'))).toMatchObject({ dest: `${TASTIC_GAMES.find((g) => g.slug === 'hexfleet')!.origin}/hexfleet/$1` })
  })

  it('reads the code the way the app does', () => {
    expect(inviteCode('k7q2px')).toBe('K7Q2PX')
    expect(inviteCode(['K7Q2PX'])).toBe('K7Q2PX')
    expect(inviteCode('K7Q-2PX')).toBe('K7Q2PX')
    expect(inviteCode('K7Q2')).toBeNull()
    expect(inviteCode(undefined)).toBeNull()
  })
})
