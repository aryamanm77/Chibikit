import {
  AVATAR_PRESETS_DATA,
  UNIVERSE_CATALOG_DATA,
} from './collectionsCatalog';

export type UniverseId =
  | 'avengers'
  | 'spiderverse'
  | 'starwars'
  | 'disney'
  | 'batman'
  | 'superman'
  | 'wb'
  | 'anime'
  | 'winter'
  | 'vicecity';

export type AssetCategory = 'frame' | 'banner' | 'effect' | 'sprite-sheet';

export interface UniverseMeta {
  id: UniverseId;
  name: string;
  shortName: string;
  accentHex: string;
  description: string;
}

export interface AssetRule {
  index: string;
  title: string;
  ratio: string;
  rule: string;
}

export interface AnimationPromptItem {
  id: string;
  title: string;
  universe: UniverseId | 'universal';
  format: string;
  ratio: string;
  grid: '2x2' | '3x3' | 'veo' | '9:16';
  prompt: string;
  linkedFrameId?: string;
  linkedEffectId?: string;
  sampleId?: string;
}

export interface CatalogPromptItem {
  id: string;
  title: string;
  universe: UniverseId;
  category: AssetCategory;
  ratio: '1:1' | '16:9' | '9:16';
  prompt: string;
  primaryColor: string;
  secondaryColor: string;
  vfxLabel: string;
  bannerImage?: string;
}

export interface ProfileEffectItem {
  id: string;
  name: string;
  description: string;
  universe: UniverseId | 'universal';
}

export interface AvatarPreset {
  id: string;
  name: string;
  universe: UniverseId;
  src: string;
  fallbackBg: string;
}

export interface ProfileComboPreset {
  id: string;
  name: string;
  subtitle: string;
  universe: UniverseId;
  avatarId: string;
  frameId: string;
  bannerId: string;
  effectId: string;
  displayName: string;
  handle: string;
  statusText: string;
  bio: string;
}

export interface ProfileLoadout {
  id: string;
  label: string;
  displayName: string;
  handle: string;
  bio: string;
  statusText: string;
  avatarId: string;
  customAvatarUrl?: string;
  frameId: string;
  bannerId: string;
  customBannerUrl?: string;
  effectId: string;
  cardTheme: 'obsidian' | 'graphite';
  savedAt?: string;
}

export const UNIVERSES: UniverseMeta[] = [
  {
    id: 'avengers',
    name: 'Avengers & Marvel',
    shortName: 'Avengers',
    accentHex: '#DC2626',
    description: 'Iron Man, Captain America, Thor, Hulk, Scarlet Witch, Doctor Strange, Black Panther, Loki, Thanos & more.',
  },
  {
    id: 'spiderverse',
    name: 'Spider-Man & Spider-Verse',
    shortName: 'Spider-Man',
    accentHex: '#EF4444',
    description: 'Miles Morales, Spider-Man, Spider-Gwen, Venom, Carnage, Symbiote Tuxedo, Deadpool Noir & more.',
  },
  {
    id: 'starwars',
    name: 'Star Wars Galaxy',
    shortName: 'Star Wars',
    accentHex: '#38BDF8',
    description: 'Darth Vader, Luke Skywalker, Yoda, Boba Fett, Han Solo, Darth Maul, Kylo Ren, Rey & galactic fleets.',
  },
  {
    id: 'disney',
    name: 'Disney & Pixar',
    shortName: 'Disney',
    accentHex: '#FBBF24',
    description: 'Mickey Mouse, Stitch, Elsa, Baymax, Simba, Toy Story, Incredibles, Wall-E, and fairytale castles.',
  },
  {
    id: 'batman',
    name: 'Batman & Gotham',
    shortName: 'Batman',
    accentHex: '#F59E0B',
    description: 'Batman, Nightwing, Joker, Harley Quinn, Catwoman, Red Hood, Robin, Bane & rainy Gotham rooftops.',
  },
  {
    id: 'superman',
    name: 'Superman & DC Heroes',
    shortName: 'Superman & DC',
    accentHex: '#2563EB',
    description: 'Superman, Supergirl, Flash, Wonder Woman, Green Lantern, Aquaman, Cyborg, Shazam & Justice League.',
  },
  {
    id: 'wb',
    name: 'Warner Bros & Wizarding',
    shortName: 'WB & Magic',
    accentHex: '#10B981',
    description: 'Harry Potter, Hogwarts, The Matrix, Dune Arrakis, Godzilla, King Kong, Sauron & Mortal Kombat.',
  },
  {
    id: 'anime',
    name: 'Anime & Shonen',
    shortName: 'Anime',
    accentHex: '#C084FC',
    description: 'Goku, Vegeta, Naruto, One Punch Man, Gojo, Demon Slayer, One Piece & Attack on Titan.',
  },
  {
    id: 'winter',
    name: 'Cozy Winter & Holiday',
    shortName: 'Cozy Winter',
    accentHex: '#38BDF8',
    description: 'Aurora winter skies, pixel-art holiday villages, alpine trains, lantern paths, and snowy campers.',
  },
  {
    id: 'vicecity',
    name: 'Vice City & Synthwave',
    shortName: 'Vice City',
    accentHex: '#F472B6',
    description: 'Miami palm twilight skies, chrome Testarossa coast cruises, neon purple dusk, and synthwave grids.',
  },
];

export const MASTER_SYSTEM_PROMPT = `You are a senior Discord Shop cosmetic artist and motion VFX designer creating stylish, community-favorite Profile Customizations (Avatars, Animated Avatar Decorations, Ultra-Wide Banners, and Outer-Edge Profile Effects) across Avengers, Spider-Man, Star Wars, Disney & Pixar, Batman & Gotham, Superman & DC, Warner Bros & Wizarding World, Anime, Cozy Winter, and Vice City.

OUTPUT FORMAT & ASSET SPECS:
1. AVATAR DECORATIONS (1:1 Square): Centered circular decorative ring with empty inner 65% pure white (#FFFFFF) circle and corners for instant transparent PNG cutout.
2. PROFILE BANNERS (16:9 / 3:1 Wide): Place hero focal points toward the center-right, leaving dark atmospheric space bottom-left for avatar overlap.
3. PROFILE EFFECTS (9:16 Vertical): Perimeter VFX overlays on solid pure white (#FFFFFF) leaving the card bio legible.
4. ANIMATED SPRITE SHEETS (1:1 Square, 2x2 or 3x3 Grid): Uniform 4-frame or 9-frame grid on solid pure white (#FFFFFF) with locked ring geometry.`;

export const ASSET_RULES: AssetRule[] = [
  {
    index: '01',
    title: 'Avatar Decorations',
    ratio: '1:1 Square',
    rule: 'Centered circular frame with clean outer corners and empty inner 65% pure white (#FFFFFF) hole for instant transparent cutout.',
  },
  {
    index: '02',
    title: 'Wide Profile Banners',
    ratio: '16:9 / 3:1 Wide',
    rule: 'Hero subject framed center-right with clean dark bottom-left breathing room for circular avatar overlap.',
  },
  {
    index: '03',
    title: 'Profile Effects',
    ratio: '9:16 Vertical',
    rule: 'Atmospheric perimeter overlays (snowfall, comic glitches, Gotham rain, pixie dust, Matrix code) on solid #FFFFFF.',
  },
  {
    index: '04',
    title: 'Animated Sprite Sheets',
    ratio: '2x2 / 3x3 Grid',
    rule: 'Uniform sequential grid on solid #FFFFFF with locked ring geometry so the slicer outputs glitch-free animated WebP/APNG loops.',
  },
];

export const ANIMATION_PROMPTS: AnimationPromptItem[] = [
  {
    id: 'loop-spiderverse-glitch',
    title: 'Spider-Verse Chromatic Web & Snow Loop',
    universe: 'spiderverse',
    format: '3x3 Sprite Sheet',
    ratio: '1:1',
    grid: '3x3',
    linkedFrameId: 'frame-spiderverse-glitch',
    linkedEffectId: 'spiderverse-glitch',
    sampleId: 'spider-glitch-3x3',
    prompt:
      'A uniform 3x3 grid sprite sheet (9 equal square frames) on solid pure white (#FFFFFF) of a sleek Spider-Verse circular avatar decoration with cyan-crimson chromatic aberration glitches and drifting snowflakes. Empty pure white (#FFFFFF) inner 65% circle.',
  },
  {
    id: 'loop-avengers-arc',
    title: 'Avengers Mark 85 Arc Plasma & Lightning Loop',
    universe: 'avengers',
    format: '3x3 Sprite Sheet',
    ratio: '1:1',
    grid: '3x3',
    linkedFrameId: 'frame-mark85-ring',
    linkedEffectId: 'arc-lightning',
    sampleId: 'spider-glitch-3x3',
    prompt:
      'A uniform 3x3 grid sprite sheet (9 equal square frames) on solid pure white (#FFFFFF) of a crimson-gold titanium Avengers circular avatar ring with orbiting cyan arc plasma and lightning bolts. Empty pure white (#FFFFFF) inner circle.',
  },
  {
    id: 'loop-starwars-kyber',
    title: 'Star Wars Twin Lightsaber & Hyperspace Loop',
    universe: 'starwars',
    format: '3x3 Sprite Sheet',
    ratio: '1:1',
    grid: '3x3',
    linkedFrameId: 'frame-vader-kyber',
    linkedEffectId: 'kyber-sparks',
    sampleId: 'vice-neon-3x3',
    prompt:
      'A uniform 3x3 grid sprite sheet (9 equal square frames) on solid pure white (#FFFFFF) of an obsidian Star Wars ring with cracked crimson and cyan kyber plasma flowing clockwise across 9 frames. Empty pure white (#FFFFFF) inner circle.',
  },
  {
    id: 'loop-disney-pixie',
    title: 'Disney Fairytale Pixie Dust & Fireworks Loop',
    universe: 'disney',
    format: '2x2 Sprite Sheet',
    ratio: '1:1',
    grid: '2x2',
    linkedFrameId: 'frame-disney-pixie',
    linkedEffectId: 'pixie-stardust',
    sampleId: 'winter-lights-2x2',
    prompt:
      'A uniform 2x2 grid sprite sheet (4 equal square frames) on solid pure white (#FFFFFF) of a sapphire-and-gold fairytale circular avatar decoration with orbiting golden pixie dust across 4 seamless frames. Empty pure white (#FFFFFF) inner circle.',
  },
  {
    id: 'loop-batman-signal',
    title: 'Batman Gotham Searchlight & Rain Loop',
    universe: 'batman',
    format: 'Veo / WebP Loop',
    ratio: '1:1',
    grid: 'veo',
    linkedFrameId: 'frame-batsignal-gold',
    linkedEffectId: 'gotham-rain',
    prompt:
      'Seamless 3-second loop animation on solid pure white (#FFFFFF). Matte carbon-kevlar tactical Batman circular avatar frame bathed in sweeping golden Gotham searchlight beams and raindrop glints. Empty pure white (#FFFFFF) inner circle.',
  },
  {
    id: 'loop-superman-solar',
    title: 'Superman Kryptonian Solar Flare Loop',
    universe: 'superman',
    format: '3x3 Sprite Sheet',
    ratio: '1:1',
    grid: '3x3',
    linkedFrameId: 'frame-superman-solar',
    linkedEffectId: 'solar-flare',
    sampleId: 'vice-neon-3x3',
    prompt:
      'A uniform 3x3 grid sprite sheet (9 equal square frames) on solid pure white (#FFFFFF) of a royal cobalt, crimson, and solar-gold circular crest ring with radiant sunbeams orbiting across 9 frames. Empty pure white (#FFFFFF) inner circle.',
  },
];

export const PROFILE_EFFECTS: ProfileEffectItem[] = [
  {
    id: 'snowfall-drift',
    name: 'Winter Snowfall & Frost Bokeh',
    description: 'Gentle drifting snowflakes and cool frost crystals floating across the profile card.',
    universe: 'winter',
  },
  {
    id: 'spiderverse-glitch',
    name: 'Spider-Verse Chromatic Glitch',
    description: 'Crisp cyan and crimson comic halftone sparks and angular glitch accents on the outer edges.',
    universe: 'spiderverse',
  },
  {
    id: 'arc-lightning',
    name: 'Avengers Arc Lightning',
    description: 'Branching blue-white Stormbreaker plasma arcs crackling along the top-right and bottom borders.',
    universe: 'avengers',
  },
  {
    id: 'kyber-sparks',
    name: 'Star Wars Kyber Sparks',
    description: 'Twin crimson Sith and electric-cyan Jedi plasma sparks drifting along the card edges.',
    universe: 'starwars',
  },
  {
    id: 'pixie-stardust',
    name: 'Disney Golden Pixie Stardust',
    description: 'Twinkling golden magic sparkles and fairytale firework stars shimmering along the border.',
    universe: 'disney',
  },
  {
    id: 'gotham-rain',
    name: 'Gotham Midnight Rain & Bats',
    description: 'Angled neo-noir rainfall streaks and dark bat silhouettes sweeping across the outer corners.',
    universe: 'batman',
  },
  {
    id: 'solar-flare',
    name: 'Kryptonian Golden Solar Flare',
    description: 'Warm solar-gold lens glints and cobalt-crimson speed streaks framing the perimeter.',
    universe: 'superman',
  },
  {
    id: 'arcane-runes',
    name: 'Wizarding Floating Lanterns',
    description: 'Warm glowing golden lanterns and emerald-silver spell wisps bobbing softly around the edges.',
    universe: 'wb',
  },
  {
    id: 'matrix-rain',
    name: 'WB Matrix Emerald Digital Rain',
    description: 'Cascading neon-emerald digital glyphs falling cleanly along the left and right edges.',
    universe: 'wb',
  },
  {
    id: 'miami-sunset',
    name: 'Vice City Sunset Shimmer',
    description: 'Warm neon magenta and gold twilight light glints with subtle palm horizon sparkles.',
    universe: 'vicecity',
  },
  {
    id: 'molten-embers',
    name: 'Volumetric Molten Embers',
    description: 'Warm forged amber embers rising softly along the left and right profile perimeter.',
    universe: 'anime',
  },
  {
    id: 'cyber-hud',
    name: 'Tactical Holographic HUD',
    description: 'Precision cyan telemetry brackets and subtle corner scanning lines.',
    universe: 'starwars',
  },
  {
    id: 'none',
    name: 'None (Clean Card)',
    description: 'No outer-edge overlay; inspect avatar decoration and banner cleanly.',
    universe: 'universal',
  },
];

export const UNIVERSE_CATALOG: CatalogPromptItem[] = UNIVERSE_CATALOG_DATA;
export const AVATAR_PRESETS: AvatarPreset[] = AVATAR_PRESETS_DATA;

export const ALL_BANNERS: CatalogPromptItem[] = UNIVERSE_CATALOG.filter(
  (item) => item.category === 'banner',
);

export const ALL_FRAMES: CatalogPromptItem[] = UNIVERSE_CATALOG.filter(
  (item) => item.category === 'frame',
);

export const PROFILE_COMBO_PRESETS: ProfileComboPreset[] = [
  {
    id: 'combo-spider-winter',
    name: 'Spider-Verse Holiday',
    subtitle: 'Miles Snow · Aurora Pine · Snowfall',
    universe: 'spiderverse',
    avatarId: 'miles-snow',
    frameId: 'frame-spiderverse-glitch',
    bannerId: 'banner-aurora-tree',
    effectId: 'snowfall-drift',
    displayName: 'Miles_1610',
    handle: '@brooklyn.web',
    statusText: 'Swinging through winter snowfall',
    bio: 'Collecting real Spider-Verse, Marvel, DC, Star Wars, and winter Discord profile packs.',
  },
  {
    id: 'combo-avengers-assemble',
    name: 'Iron Man & Avengers',
    subtitle: 'Iron Man · Avengers HD · Arc',
    universe: 'avengers',
    avatarId: 'web-av-346-iron-man',
    frameId: 'frame-mark85-ring',
    bannerId: 'web-bn-avengers-jx3gxy',
    effectId: 'arc-lightning',
    displayName: 'Stark_Mark85',
    handle: '@avengers.hq',
    statusText: 'Arc reactor telemetry nominal',
    bio: 'Marvel Avengers web portraits, HD skyline banners, and animated titanium rings.',
  },
  {
    id: 'combo-batman-gotham',
    name: 'Dark Knight Gotham',
    subtitle: 'Batman · Gotham HD · Rain',
    universe: 'batman',
    avatarId: 'web-av-69-batman',
    frameId: 'frame-batsignal-gold',
    bannerId: 'web-bn-batman-g7leed',
    effectId: 'gotham-rain',
    displayName: 'Vengeance_01',
    handle: '@gotham.watch',
    statusText: 'Patrolling rain-soaked rooftops',
    bio: 'Real Batman & Gotham web banners paired with Bat-Signal decorations and rain effects.',
  },
  {
    id: 'combo-superman-dawn',
    name: 'Man of Steel',
    subtitle: 'Superman · Metropolis HD · Solar',
    universe: 'superman',
    avatarId: 'web-av-644-superman',
    frameId: 'frame-superman-solar',
    bannerId: 'web-bn-superman-dpgdp3',
    effectId: 'solar-flare',
    displayName: 'KalEl_Prime',
    handle: '@metropolis.sun',
    statusText: 'Up, up, and away',
    bio: 'Classic Superman & DC Heroes web collections with Kryptonian solar-gold borders.',
  },
  {
    id: 'combo-starwars-fleet',
    name: 'Darth Vader Empire',
    subtitle: 'Darth Vader · Galaxy HD · Kyber',
    universe: 'starwars',
    avatarId: 'web-av-208-darth-vader',
    frameId: 'frame-vader-kyber',
    bannerId: 'web-bn-starwars-kx5v57',
    effectId: 'kyber-sparks',
    displayName: 'LordVader',
    handle: '@outer.rim',
    statusText: 'Commanding the orbital fleet',
    bio: 'Star Wars galaxy web banners, Sith portraits, and crimson-cyan kyber plasma sparks.',
  },
  {
    id: 'combo-disney-fireworks',
    name: 'Disney Fairytale',
    subtitle: 'Disney Castle HD · Pixie Dust',
    universe: 'disney',
    avatarId: 'web-av-476-mr-incredible',
    frameId: 'frame-disney-pixie',
    bannerId: 'web-bn-disney-yq56d7',
    effectId: 'pixie-stardust',
    displayName: 'PixarMagic',
    handle: '@kingdom.stars',
    statusText: 'Watching castle fireworks',
    bio: 'Disney & Pixar web character art, fairytale castle banners, and golden pixie stardust.',
  },
  {
    id: 'combo-wb-hogwarts',
    name: 'Wizarding World WB',
    subtitle: 'Harry Potter · Hogwarts HD · Lanterns',
    universe: 'wb',
    avatarId: 'web-av-310-harry-potter',
    frameId: 'frame-hogwarts-gold',
    bannerId: 'web-bn-wb-96jl7d',
    effectId: 'arcane-runes',
    displayName: 'Potter_934',
    handle: '@hogwarts.express',
    statusText: 'Lanterns glowing over the lake',
    bio: 'Warner Bros & Wizarding World web banners paired with antique brass rings.',
  },
  {
    id: 'combo-spiderman-classic',
    name: 'Spider-Man Skyline',
    subtitle: 'Spider-Man · City Swing HD · Glitch',
    universe: 'spiderverse',
    avatarId: 'web-av-620-spider-man',
    frameId: 'frame-spiderverse-glitch',
    bannerId: 'web-bn-spiderverse-zm825o',
    effectId: 'spiderverse-glitch',
    displayName: 'FriendlyWeb',
    handle: '@queens.spidey',
    statusText: 'Swinging across Midtown',
    bio: 'Classic Spider-Man web art, skyline banners, and chromatic comic glitch rings.',
  },
  {
    id: 'combo-vice-sunset',
    name: 'Vice City Sunset',
    subtitle: 'Outrun GT · Vice Palms · Shimmer',
    universe: 'vicecity',
    avatarId: 'outrun-gt',
    frameId: 'frame-vice-sunset',
    bannerId: 'banner-vice-couple',
    effectId: 'miami-sunset',
    displayName: 'ViceDrive86',
    handle: '@leonida.nights',
    statusText: 'Cruising Ocean Beach at sunset',
    bio: 'Synthwave coast drives, palm twilight banners, and neon outrun profile aesthetics.',
  },
  {
    id: 'combo-noir-merc',
    name: 'Noir Mercenary',
    subtitle: 'Deadpool Noir · Xero Dusk · Glitch',
    universe: 'spiderverse',
    avatarId: 'deadpool-noir',
    frameId: 'frame-noir-katana',
    bannerId: 'banner-xero-dusk',
    effectId: 'spiderverse-glitch',
    displayName: 'Wade.Noir',
    handle: '@katanas.ink',
    statusText: 'Monochrome mode enabled',
    bio: 'High-contrast ink noir PFPs, dusk skyline banners, and animated chromatic accents.',
  },
  {
    id: 'combo-symbiote-gala',
    name: 'Symbiote Midnight',
    subtitle: 'Symbiote Tux · Midnight Drive · Arc',
    universe: 'spiderverse',
    avatarId: 'symbiote-tux',
    frameId: 'frame-symbiote-tux',
    bannerId: 'banner-holiday-drive',
    effectId: 'arc-lightning',
    displayName: 'BlackSuit.PP',
    handle: '@symbiote.formal',
    statusText: 'Late night mountain drive',
    bio: 'Black-tie symbiote style paired with pixel-art midnight winter roads.',
  },
  {
    id: 'combo-thor-thunder',
    name: 'Thor God of Thunder',
    subtitle: 'Thor · Avengers Storm HD · Arc',
    universe: 'avengers',
    avatarId: 'web-av-659-thor',
    frameId: 'frame-thor-storm',
    bannerId: 'web-bn-avengers-131myv',
    effectId: 'arc-lightning',
    displayName: 'Odinson_99',
    handle: '@asgard.storm',
    statusText: 'Summoning Stormbreaker',
    bio: 'Asgardian thunder avatars, Avengers HD banners, and high-voltage arc effects.',
  },
  {
    id: 'combo-cap-shield',
    name: 'Captain America',
    subtitle: 'Cap · Marvel Horizon HD · Arc',
    universe: 'avengers',
    avatarId: 'web-av-149-captain-america',
    frameId: 'frame-cap-shield',
    bannerId: 'web-bn-avengers-xlp9gv',
    effectId: 'cyber-hud',
    displayName: 'Steve_1941',
    handle: '@shield.leader',
    statusText: 'On your left',
    bio: 'Captain America web portraits paired with brushed vibranium star-shield frames.',
  },
  {
    id: 'combo-joker-gotham',
    name: 'Gotham Arkham Chaos',
    subtitle: 'Joker · Gotham Noir HD · Rain',
    universe: 'batman',
    avatarId: 'web-av-370-joker',
    frameId: 'frame-arkham-carbon',
    bannerId: 'web-bn-batman-ymvrjl',
    effectId: 'gotham-rain',
    displayName: 'ArkhamWild',
    handle: '@gotham.nights',
    statusText: 'Why so serious?',
    bio: 'Dark Gotham HD web banners, Arkham portraits, and moody midnight rain overlays.',
  },
  {
    id: 'combo-flash-speed',
    name: 'The Flash Speed Force',
    subtitle: 'Flash · DC Skyline HD · Solar',
    universe: 'superman',
    avatarId: 'web-av-263-flash',
    frameId: 'frame-speedforce-bolt',
    bannerId: 'web-bn-superman-6lld66',
    effectId: 'solar-flare',
    displayName: 'Barry_Allen',
    handle: '@central.speed',
    statusText: 'Breaking the light barrier',
    bio: 'Scarlet speedster web portraits, DC HD banners, and golden lightning rings.',
  },
  {
    id: 'combo-boba-mando',
    name: 'Boba Fett Bounty',
    subtitle: 'Boba Fett · Star Wars HD · HUD',
    universe: 'starwars',
    avatarId: 'web-av-127-boba-fett',
    frameId: 'frame-beskar-ring',
    bannerId: 'web-bn-starwars-0p6qe3',
    effectId: 'cyber-hud',
    displayName: 'Boba_Fett',
    handle: '@beskar.guild',
    statusText: 'Tracking bounty in Outer Rim',
    bio: 'Mandalorian Beskar rings, Star Wars web banners, and holographic HUD brackets.',
  },
  {
    id: 'combo-anime-goku',
    name: 'Dragon Ball Shonen',
    subtitle: 'Goku · Anime Skyline HD · Embers',
    universe: 'anime',
    avatarId: 'web-av-289-goku',
    frameId: 'frame-shonen-aura',
    bannerId: 'web-bn-anime-285e6x',
    effectId: 'molten-embers',
    displayName: 'Kakarot_UI',
    handle: '@shonen.aura',
    statusText: 'Training in hyper-gravity',
    bio: 'Anime character web portraits, twilight landscape banners, and blazing spirit auras.',
  },
  {
    id: 'combo-anime-naruto',
    name: 'Hidden Leaf Shinobi',
    subtitle: 'Naruto · Neon Tokyo HD · Embers',
    universe: 'anime',
    avatarId: 'web-av-485-naruto-uzumaki',
    frameId: 'frame-wisteria-petal',
    bannerId: 'web-bn-anime-r2g7rm',
    effectId: 'molten-embers',
    displayName: 'Uzumaki_7th',
    handle: '@konoha.will',
    statusText: 'Believe it!',
    bio: 'Shonen anime web collections paired with glowing wisteria and ember effects.',
  },
  {
    id: 'combo-cozy-plush',
    name: 'Cozy Pixel Winter',
    subtitle: 'Spidey Plush · Pixel Village · Snow',
    universe: 'winter',
    avatarId: 'spidey-kitty-plush',
    frameId: 'frame-plush-cozy',
    bannerId: 'banner-pixel-village',
    effectId: 'snowfall-drift',
    displayName: 'CozyWebs',
    handle: '@earbud.duo',
    statusText: 'Sharing lo-fi winter playlists',
    bio: 'Plushie crossovers, lavender pixel-art holiday towns, and soft snowfall loops.',
  },
  {
    id: 'combo-alpine-express',
    name: 'Alpine Express',
    subtitle: 'Festive Spidey · Winter Train · Embers',
    universe: 'winter',
    avatarId: 'festive-spidey',
    frameId: 'frame-winter-lights',
    bannerId: 'banner-winter-train',
    effectId: 'molten-embers',
    displayName: 'HolidaySpidey',
    handle: '@alpine.express',
    statusText: 'Next stop: Snow Village',
    bio: 'Festive comic avatars, glowing alpine train viaducts, and warm fairy-light rings.',
  },
];

export const DEFAULT_LOADOUT: ProfileLoadout = {
  id: 'default-loadout',
  label: 'Spider-Verse Holiday',
  displayName: 'Miles_1610',
  handle: '@brooklyn.web',
  bio: 'Collecting real Spider-Verse, Marvel, DC, Star Wars, and winter Discord profile packs.',
  statusText: 'Swinging through winter snowfall',
  avatarId: 'miles-snow',
  frameId: 'frame-spiderverse-glitch',
  bannerId: 'banner-aurora-tree',
  effectId: 'snowfall-drift',
  cardTheme: 'obsidian',
};
