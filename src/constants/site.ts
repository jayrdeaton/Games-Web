import { type AppIconImage, GAME_ICONS } from '@infinitetoken/site-kit/games'
import type { Platforms } from '@infinitetoken/site-kit/platforms'

export const SITE = {
  name: 'Infinite Token Games',
  url: 'https://games.infinitetoken.com',
  tagline: 'Free games with no ads, no sign-in, and no tracking. Play them right here in your browser.',
  email: 'support@infinitetoken.com',
  company: { name: 'Infinite Token', url: 'https://infinitetoken.com' },
  /** A Stripe Payment Link (customers choose what to pay) on Infinite Token's account. The tip card, the footer's Tip
   *  link and the privacy policy's Tips section only appear once it is set. */
  tipUrl: ''
}

export type Author = { name: string; url: string }

/** The home page's sections in page order: the headings over their cards, and the header's tabs (`short` below lg, so
 *  the four fit beside the logo on a phone) */
export const SECTIONS = [
  { id: 'tastic', label: 'Tastic Games', short: 'Tastic' },
  { id: 'coming-soon', label: 'Coming Soon', short: 'Coming Soon' },
  { id: '6502', label: '6502 Cartridges', short: '6502' },
  // Last (Jay, 2026-10-22): not Tastic games, each on its own site
  { id: 'more', label: 'More to Play', short: 'More' }
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

/** Who made each game: every game card and 6502 page shows its author's byline, linked to their site */
export const AUTHORS = {
  jay: { name: 'Jay Deaton', url: 'https://jaydeaton.com' },
  aaron: { name: 'A.C. Wright', url: 'https://acwrightdesign.com' }
} satisfies Record<string, Author>

/** A game's app stores, shown as platform chips under its buttons (PlatformChips from @infinitetoken/site-kit) after the
 *  Web chip the card adds itself. Each is 'soon' until the listing is live, then the listing, short and region-free: ios
 *  https://apps.apple.com/app/id<the app's Apple ID>, android https://play.google.com/store/apps/details?id=<its
 *  android.package>. The site-alignment check looks each game up by bundle ID and flags one that's live but not linked. */
export type StoreLinks = {
  platforms: Pick<Platforms, 'ios' | 'android'>
}

/** One game inside a pack: its name and the page the pack's Home opens for it, relative to the pack's /<slug>/.
 *  `formerSlug` is the path it had as an app of its own: /<formerSlug> and everything under it 308 to this page
 *  (src/utils/vercelRoutes.ts), since its old pages have no counterpart in the pack. */
export type PackGame = { name: string; path: string; formerSlug?: string }

export type TasticGame = StoreLinks & {
  /** The path the game is served at (games.infinitetoken.com/<slug>/) and its Vercel project's name */
  slug: string
  /** The home-screen and web name */
  name: string
  author: Author
  /** The App Store name, the game's eas.json submit.production.ios.appName: the name plus "Tastic", or the name itself
   *  for a pack, whose name already ends in Tastic, except CardTastic's "CardTastic: Solitaire & More" ("CardTastic"
   *  alone was taken) */
  storeName: string
  description: string
  /** Its icon from Site-Kit's GAME_ICONS, the same on every site, drawn by Site-Kit's AppIcon */
  icon: AppIconImage
  /** Its public source. Left out while the repository is private, and the card and support page then have no link to it */
  repo?: string
  /** The game's own production deployment, which /<slug>/ is proxied to (see src/utils/vercelRoutes.ts). The
   *  <project>-infinite-token.vercel.app aliases sit behind Vercel's login, so these are the public production aliases. */
  origin: string
  /** Paths the game was served at before a rename, each redirected to /<slug>/ with the rest of the path kept */
  formerSlugs?: string[]
  /** A pack's games, in its Home's order: the card links each one, and the sitemap lists them */
  games?: PackGame[]
}

/** HexFleet first, then the Tastic games alphabetically (Jay, 2026-11-20; AlphaTastic was Hangman until 2026-11-25).
 *  Every surface lists the games in this order, and so does the preview card (scripts/og-image.html). */
export const TASTIC_GAMES: TasticGame[] = [
  {
    slug: 'hexfleet',
    name: 'HexFleet',
    author: AUTHORS.jay,
    storeName: 'HexFleet',
    description: 'Turn-based starship battles on a hex grid. Plan in secret, then watch every shot play out at once. Take on the CPU, pass the screen, or challenge a friend online.',
    icon: GAME_ICONS.hexfleet,
    origin: 'https://hexfleet.vercel.app',
    platforms: { ios: 'https://apps.apple.com/app/id6836124551', android: 'https://play.google.com/store/apps/details?id=com.jayrdeaton.HexFleet' }
  },
  {
    slug: 'alphatastic',
    name: 'AlphaTastic',
    author: AUTHORS.jay,
    storeName: 'AlphaTastic',
    description: 'Four word games in one: Hangman, Word Search, Jumble and Cryptogram. 19k+ puzzles across 50+ packs, hand-drawn art, and Pass & Play with friends.',
    icon: GAME_ICONS.alphatastic,
    repo: 'https://github.com/jayrdeaton/AlphaTastic',
    origin: 'https://alphatastic.vercel.app',
    platforms: { ios: 'soon', android: 'soon' },
    // Hangman until 2026-11-25
    formerSlugs: ['hangman'],
    games: [
      { name: 'Hangman', path: 'loadout/hangman' },
      { name: 'Word Search', path: 'loadout/wordsearch' },
      { name: 'Jumble', path: 'loadout/jumble' },
      { name: 'Cryptogram', path: 'loadout/cryptogram' }
    ]
  },
  {
    slug: 'atlastastic',
    name: 'AtlasTastic',
    author: AUTHORS.jay,
    storeName: 'AtlasTastic',
    description: 'Five map games in one, on a real globe: Puzzle, Place, Find, Compare and Shape. Learn the states, a continent, or the whole world.',
    icon: GAME_ICONS.atlastastic,
    // No repo: AtlasTastic's is private
    origin: 'https://atlastastic.vercel.app',
    platforms: { ios: 'soon', android: 'soon' },
    games: [
      { name: 'Puzzle', path: 'loadout/puzzle' },
      { name: 'Place', path: 'loadout/place' },
      { name: 'Find', path: 'loadout/find' },
      { name: 'Compare', path: 'loadout/compare' },
      { name: 'Shape', path: 'loadout/shape' }
    ]
  },
  {
    slug: 'cardtastic',
    name: 'CardTastic',
    author: AUTHORS.jay,
    storeName: 'CardTastic: Solitaire & More',
    description: 'Twenty card games in one: eleven solitaire games and nine to play together, from Klondike and FreeCell to Gin Rummy and Crazy Eights.',
    icon: GAME_ICONS.cardtastic,
    repo: 'https://github.com/jayrdeaton/CardTastic',
    origin: 'https://cardtastic-web.vercel.app',
    platforms: { ios: 'https://apps.apple.com/app/id6824391634', android: 'https://play.google.com/store/apps/details?id=com.infinitetoken.cardtastic' },
    // Solitaire until 2026-11-11
    formerSlugs: ['solitaire']
  },
  {
    slug: 'dueltastic',
    name: 'DuelTastic',
    author: AUTHORS.jay,
    storeName: 'DuelTastic',
    description: 'Four duel games in one: Trap, Turf, Tag and Snake. Take on the CPU, or face a friend on one shared screen.',
    icon: GAME_ICONS.dueltastic,
    repo: 'https://github.com/jayrdeaton/DuelTastic',
    origin: 'https://dueltastic.vercel.app',
    platforms: { ios: 'https://apps.apple.com/app/id6834025841', android: 'https://play.google.com/store/apps/details?id=com.infinitetoken.dueltastic' },
    // LightCycles (as Trap) and Snake were apps of their own until 2026-11-11
    games: [
      { name: 'Trap', path: 'loadout/trap', formerSlug: 'lightcycles' },
      { name: 'Turf', path: 'loadout/turf' },
      { name: 'Tag', path: 'loadout/tag' },
      { name: 'Snake', path: 'loadout/snake', formerSlug: 'snake' }
    ]
  },
  {
    slug: 'pucktastic',
    name: 'PuckTastic',
    author: AUTHORS.jay,
    storeName: 'PuckTastic',
    description: 'Four tabletop puck games in one: Box Hockey, Air Hockey, Paddles and Breaker. Take on the CPU, or a friend across the table.',
    icon: GAME_ICONS.pucktastic,
    repo: 'https://github.com/jayrdeaton/PuckTastic',
    origin: 'https://pucktastic.vercel.app',
    // The BoxHockey app grown into four games (2026-11-11), so it keeps BoxHockey's App Store and Google Play listings
    platforms: { ios: 'https://apps.apple.com/app/id6824717751', android: 'https://play.google.com/store/apps/details?id=com.infinitetoken.boxhockey' },
    // Box Hockey was an app of its own until 2026-11-11; Air Hockey and Paddles (Pong's successor) were coming soon
    games: [
      { name: 'Box Hockey', path: 'loadout/boxhockey', formerSlug: 'boxhockey' },
      { name: 'Air Hockey', path: 'loadout/airhockey' },
      { name: 'Paddles', path: 'loadout/paddles' },
      { name: 'Breaker', path: 'loadout/breaker' }
    ]
  }
]

/** Apple's ID for Infinite Token LLC's developer team, which signs the iOS apps. With a bundle ID it makes the app ID that
 *  /.well-known/apple-app-site-association names */
export const APPLE_TEAM_ID = '6J8NCZC8G6'

/** A game with online play. A friend's invite link, https://games.infinitetoken.com/<slug>/join/<code>, opens the match in
 *  the game where it's installed (a universal link on iOS, a verified App Link on Android) and its invite page here where
 *  it isn't (src/pages/[game]/join/[[code]].vue). The two /.well-known files that tie the links to the apps are built
 *  from this list (src/utils/appLinks.ts) */
export type OnlineGame = {
  slug: string
  name: string
  /** Its icon from Site-Kit's GAME_ICONS, as the Tastic cards draw it */
  icon: AppIconImage
  /** The link preview every one of its invites shares (1200x630), rendered from scripts/<slug>-invite.html */
  ogImage: string
  /** The app's URL scheme, for Open in <name>: iOS doesn't open an app from a universal link typed or pasted into Safari */
  scheme: string
  /** Its app.json ios.bundleIdentifier and android.package */
  bundleId: string
  androidPackage: string
  /** Where the invite page sends someone without the game, as platform chips. While online play is in friends' builds
   *  only, a TestFlight public link and Google Play's test track; once it's in the stores, the listings. 'soon' until
   *  there is one */
  get: Pick<Platforms, 'ios' | 'android'>
  /** SHA-256 fingerprints of the keys its Android builds are signed with (Play App Signing's from Play Console, and EAS's
   *  for builds from outside Play), for /.well-known/assetlinks.json. Empty until they're known, and Android opens the
   *  links in the browser until then */
  androidFingerprints: string[]
}

export const ONLINE_GAMES: OnlineGame[] = [
  {
    slug: 'hexfleet',
    name: 'HexFleet',
    icon: GAME_ICONS.hexfleet,
    ogImage: '/images/hexfleet-invite.png',
    scheme: 'hexfleet',
    bundleId: 'com.jayrdeaton.HexFleet',
    androidPackage: 'com.jayrdeaton.HexFleet',
    get: { ios: 'https://apps.apple.com/app/id6836124551', android: 'soon' },
    // Play App Signing's key (every install from Play), then EAS's upload key (preview builds from outside Play)
    androidFingerprints: ['1C:67:78:08:40:03:1A:6F:5C:59:72:38:C7:A3:AC:F8:ED:62:F0:84:52:3B:DE:7A:62:96:BC:6F:FF:A8:9B:CC', '69:BA:66:A2:2F:F5:06:39:18:53:0C:7A:56:E8:69:83:ED:4D:4D:9A:EA:52:4F:91:89:F9:40:99:59:3E:54:7F']
  }
]

/** Every game that keeps data on the game server, by slug: the online games, and CardTastic for its daily leaderboards
 *  (no invites, so it isn't one of ONLINE_GAMES). Each has a page for deleting that data without the game,
 *  src/pages/delete-data/<slug>.vue, which Google Play's account deletion question links to */
export const DELETE_DATA_SLUGS = [...ONLINE_GAMES.map((g) => g.slug), 'cardtastic']

export type OtherApp = StoreLinks & {
  name: string
  author: Author
  description: string
  /** Its icon from Site-Kit's GAME_ICONS, like the Tastic games' */
  icon: AppIconImage
  /** Its own site: these aren't proxied under /<slug>/ */
  url: `https://${string}`
  /** Its public source. Left out while the repository is private (How Big?'s), and the card then has no Source button */
  repo?: string
}

/** Infinite Token apps that aren't Tastic games, alphabetically. They don't share player profiles, and each has its own
 *  site, privacy policy and support page, so their cards link out and the privacy and support pages here leave them out.
 *  How Big? isn't a game at all, but Jay put it here beside Swirlio (2026-12-16: "it fits more with swirlio"). */
export const MORE_TO_PLAY: OtherApp[] = [
  {
    name: 'How Big?',
    author: AUTHORS.jay,
    description: 'Is Texas bigger than France? Lay any country, state, city, lake, sea or national park over another at its true size on a real map, then drag it anywhere in the world.',
    icon: GAME_ICONS.howbig,
    url: 'https://howbig.infinitetoken.com',
    // No repo: How Big?'s is private
    platforms: { ios: 'https://apps.apple.com/app/id6842981156', android: 'https://play.google.com/store/apps/details?id=com.infinitetoken.HowBig' }
  },
  {
    name: 'Swirlio',
    author: AUTHORS.jay,
    description: "A hands-on kaleidoscope you can push, pinch, and twist. Fill it with colors and bouncing beads and mirror it up to twelve ways. There's nothing to win, just a pattern to play with.",
    icon: GAME_ICONS.swirlio,
    url: 'https://swirlio.infinitetoken.com',
    repo: 'https://github.com/jayrdeaton/Swirlio',
    platforms: { ios: 'https://apps.apple.com/app/id6824430243', android: 'soon' }
  }
]

export type UpcomingGame = {
  name: string
  author: Author
  description: string
  /** Its icon, added to Site-Kit's GAME_ICONS like the Tastic games' */
  icon: AppIconImage
  repo: string
}

/** Tastic games on the way: shown with a Coming Soon badge and no Play button, and moved to TASTIC_GAMES when they ship */
export const COMING_SOON: UpcomingGame[] = [
  // AirHockey and Pong went into PuckTastic (2026-11-11), Pong as Paddles and Breaker
]

export type VideoCard = 'tms9918a' | 'picovdp'

export type Cartridge = {
  /** The page's path: games.infinitetoken.com/6502/<slug> */
  slug: string
  name: string
  author: Author
  description: string
  /** A 320x240 emulator capture, scaled 3x with nearest-neighbor (see CLAUDE.md, 6502 cartridges) */
  screenshot: string
  repo: string
  /** The ROM image, pinned to a commit so a push to the cartridge's main branch never changes the live page.
   *  raw.githubusercontent.com sends Access-Control-Allow-Origin: *, which the emulator's cross-origin fetch needs. */
  cart: string
  /** The video card it's built for, when that isn't the TMS9918A */
  vdp?: VideoCard
  controls: { keys: string; action: string }[]
  /** Kept off the site for now (no card, page, or support line); drop the flag to bring it back */
  hidden?: boolean
  /** Its old page paths after a rename: /6502/<former> 308s to /6502/<slug> (TrailDuel was LightCycles until 2026-11-19) */
  formerSlugs?: string[]
}

const ALL_CARTRIDGES: Cartridge[] = [
  {
    slug: 'wizardslab',
    name: 'Wizards Lab',
    author: AUTHORS.aaron,
    description: 'Potions rain down in vials of six colors. Line up three or more to make them react and vanish, and set off the arcane reagents for chain reactions.',
    screenshot: '/images/6502/wizardslab.png',
    repo: 'https://github.com/acwright/WIZARDSLAB',
    cart: 'https://raw.githubusercontent.com/acwright/WIZARDSLAB/59ed3d64f4efa5b0977fe264be3cf0b228e6a7dc/AC6502/WizardsLab.crt',
    controls: [
      { keys: 'Space or Return', action: 'Start' },
      { keys: 'Arrow keys or A, D', action: 'Move' },
      { keys: 'Up arrow or W', action: 'Rotate' },
      { keys: 'Space or Q', action: 'Rotate back' },
      { keys: 'Down arrow or S', action: 'Drop faster' },
      { keys: 'P', action: 'Pause' }
    ]
  },
  {
    slug: 'hexfleet',
    name: 'HexFleet',
    author: AUTHORS.jay,
    description: 'Turn-based starship battles on a hex grid. Everyone plans in secret, then every ship moves and fires at once. Up to four ships, people and CPUs in any mix, all against all or in two teams, with four factions and their specials.',
    screenshot: '/images/6502/hexfleet.png',
    repo: 'https://github.com/jayrdeaton/6502-HexFleet',
    cart: 'https://raw.githubusercontent.com/jayrdeaton/6502-HexFleet/b47c9b00a777660672c3c9160f8917cf2b597b6b/HexFleet.crt',
    vdp: 'picovdp',
    controls: [
      { keys: 'Arrow keys or WASD', action: 'Move the cursor, and change options on the title screen' },
      { keys: 'Space or Enter', action: 'Start, pick, and lock in' },
      { keys: 'X', action: 'Swap Laser, Torpedo, and your special' }
    ]
  },
  {
    slug: 'pong',
    name: 'Pong',
    author: AUTHORS.jay,
    description: 'Classic Pong against a CPU paddle, or two players on one keyboard. First to 11 wins.',
    screenshot: '/images/6502/pong.png',
    repo: 'https://github.com/jayrdeaton/6502-Pong',
    cart: 'https://raw.githubusercontent.com/jayrdeaton/6502-Pong/92262c05eb1551bb4ecfba0d825156b926b5f7d5/Pong.crt',
    controls: [
      { keys: 'W and S', action: 'Move the left paddle' },
      { keys: 'Up and Down arrows', action: 'Move the right paddle' },
      { keys: 'Space', action: 'Choose a mode, pause, and resume' }
    ],
    // Hidden 2026-10-22 (Jay): not fully fleshed out yet
    hidden: true
  },
  {
    slug: 'snake',
    name: 'Snake',
    author: AUTHORS.jay,
    description: 'Grow by eating the food, and stay clear of the walls and your own tail. The title screen remembers your high score.',
    screenshot: '/images/6502/snake.png',
    repo: 'https://github.com/jayrdeaton/6502-Snake',
    cart: 'https://raw.githubusercontent.com/jayrdeaton/6502-Snake/48f6a2afa2ee209cea7c96148f6e29f3d365ebd6/Snake.crt',
    controls: [
      { keys: 'Arrow keys or WASD', action: 'Move' },
      { keys: 'Space', action: 'Start, pause, and resume' }
    ]
  },
  {
    // LightCycles until 2026-11-19, renamed to keep Tron's name off it (as DuelTastic did with Trap); its old page forwards here
    slug: 'trailduel',
    formerSlugs: ['lightcycles'],
    name: 'TrailDuel',
    author: AUTHORS.jay,
    description: 'Each rider leaves a trail behind them. Turn sharply, stay off every trail, and be the last one riding, against a friend or the CPU, at one of three speeds.',
    screenshot: '/images/6502/trailduel.png',
    repo: 'https://github.com/jayrdeaton/6502-TrailDuel',
    cart: 'https://raw.githubusercontent.com/jayrdeaton/6502-TrailDuel/e536e5427a82d55ea5c734bca8af8f34f272c991/TrailDuel.crt',
    vdp: 'picovdp',
    controls: [
      { keys: 'Arrow keys or WASD', action: 'Pick the mode, speed, and colors on the title screen' },
      { keys: 'W, A, S, D', action: 'Steer the first rider' },
      { keys: 'Arrow keys', action: 'Steer the second rider' },
      { keys: 'Space or Enter', action: 'Start, pause, and resume' }
    ]
  }
]

/** The carts on the site, in order: Wizards Lab first (Jay, 2026-10-22), then Jay's alphabetically */
export const CARTRIDGES = ALL_CARTRIDGES.filter((c) => !c.hidden)

/** A.C. Wright's AC6502 emulator, served from his GitHub Pages and built to be framed on other sites */
export const EMULATOR = {
  name: 'AC6502 Emulator',
  author: 'A.C. Wright',
  embed: 'https://acwright.github.io/6502-EMULATOR/embed.html',
  repo: 'https://github.com/acwright/6502-EMULATOR',
  computer: 'https://github.com/acwright/6502-ACE'
}
