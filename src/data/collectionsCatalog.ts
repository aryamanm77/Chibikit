import type { AvatarPreset, CatalogPromptItem } from './megaPackData';

/**
 * 100% Local Downloaded Web & Attached Media Collection Pack:
 * - 74 Real Ultra-Wide Banners (10 attached + 64 downloaded HD web banners in /public/assets/web/banners/)
 * - 87 Real Character Avatars (6 attached + 81 downloaded web portraits in /public/assets/web/avatars/)
 * - 42 Animated 1:1 Avatar Decorations
 */
export const UNIVERSE_CATALOG_DATA: CatalogPromptItem[] = [
  {
    "id": "banner-aurora-tree",
    "title": "Aurora Winter Pine & Northern Lights",
    "universe": "winter",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#EC4899",
    "secondaryColor": "#10B981",
    "vfxLabel": "Attached showcase banner",
    "bannerImage": "/assets/aistudio/aurora-christmas-tree-snowy-winter-landscape_4fe66259.webp",
    "prompt": "Ultra-wide atmospheric winter profile banner with swirling pink-emerald aurora over a lit Christmas tree."
  },
  {
    "id": "banner-pixel-village",
    "title": "Pixel-Art Winter Sunset Village",
    "universe": "winter",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#C084FC",
    "secondaryColor": "#F59E0B",
    "vfxLabel": "Attached pixel-art banner",
    "bannerImage": "/assets/aistudio/pixel-art-winter-christmas-village-sunset_73e8309c.webp",
    "prompt": "Ultra-wide 16-bit pixel-art winter banner with lavender sunset sky, cozy cabins, and glowing Christmas tree."
  },
  {
    "id": "banner-holiday-drive",
    "title": "Midnight Holiday Gift Drive",
    "universe": "winter",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#EF4444",
    "secondaryColor": "#1E3A8A",
    "vfxLabel": "Attached pixel-art banner",
    "bannerImage": "/assets/aistudio/holiday-drive-red-car-christmas-snowy-mountain-r_3342a7f6.webp",
    "prompt": "Ultra-wide pixel-art winter night banner with full moon, mountain lake village, and vintage red hatchback."
  },
  {
    "id": "banner-winter-train",
    "title": "Alpine Express Snowy Bridge",
    "universe": "winter",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#F59E0B",
    "secondaryColor": "#1E293B",
    "vfxLabel": "Attached painterly banner",
    "bannerImage": "/assets/aistudio/winter-train-snowy-village-bridge_1d086bf0.webp",
    "prompt": "Ultra-wide painterly winter twilight banner with crimson railcar crossing a stone viaduct above an alpine village."
  },
  {
    "id": "banner-lantern-path",
    "title": "Lantern Ridge & Velvet Bow Path",
    "universe": "winter",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#FB923C",
    "secondaryColor": "#DC2626",
    "vfxLabel": "Attached painterly banner",
    "bannerImage": "/assets/aistudio/winter-sunset-mountain-town-path_11bac644.webp",
    "prompt": "Ultra-wide scenic winter sunset banner with cobblestone overlook, glowing lanterns, and crimson velvet bows."
  },
  {
    "id": "banner-holiday-van",
    "title": "Snowy Camper Alpine Sunrise",
    "universe": "winter",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#EF4444",
    "secondaryColor": "#38BDF8",
    "vfxLabel": "Attached painterly banner",
    "bannerImage": "/assets/aistudio/red-holiday-van-snowy-mountains_1e0d7cde.webp",
    "prompt": "Ultra-wide painted alpine sunrise banner with retro red camper van carrying a snowy pine tree."
  },
  {
    "id": "banner-alpine-cablecar",
    "title": "Alpine Sunset Cable Car Village",
    "universe": "winter",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#F97316",
    "secondaryColor": "#0EA5E9",
    "vfxLabel": "Attached painterly banner",
    "bannerImage": "/assets/aistudio/alpine-sunset-cable-car-village_a42fc888.webp",
    "prompt": "Ultra-wide alpine sunset banner with glowing holiday cable car above a snowy mountain village."
  },
  {
    "id": "banner-vice-couple",
    "title": "Vice Sunset Palms & Skyline",
    "universe": "vicecity",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#F472B6",
    "secondaryColor": "#FB923C",
    "vfxLabel": "Attached Vice City banner",
    "bannerImage": "/assets/aistudio/neon-miami-couple-palm-sunset_588b80d5.png",
    "prompt": "Ultra-wide Miami twilight gaming banner with silhouetted palms and sunlit art-deco facades."
  },
  {
    "id": "banner-xero-dusk",
    "title": "Neon Outlaws Xero Dusk",
    "universe": "vicecity",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#A855F7",
    "secondaryColor": "#EC4899",
    "vfxLabel": "Attached Vice City banner",
    "bannerImage": "/assets/aistudio/xero-gas-masked-duo-sunset_b8b9909b.png",
    "prompt": "Ultra-wide purple-and-pink Miami dusk banner with retro neon awning and classic coupe."
  },
  {
    "id": "banner-outrun-coast",
    "title": "Outrun Silver GT Palm Coast",
    "universe": "vicecity",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#F97316",
    "secondaryColor": "#EC4899",
    "vfxLabel": "Attached synthwave banner",
    "bannerImage": "/assets/aistudio/silver-sports-car-palm-coast-sunset_2cd2715e.webp",
    "prompt": "Retro synthwave coast banner with chrome silver wedge supercar and sunset palm boardwalk."
  },
  {
    "id": "web-bn-avengers-jx3gxy",
    "title": "Avengers Endgame Assembly Skyline",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#999999",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-avengers-jx3gxy.jpg",
    "prompt": "Ultra-wide Avengers Endgame Assembly Skyline Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-131myv",
    "title": "Stark Tower Arc Reactor Night",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#cc0000",
    "vfxLabel": "Web HD · 2560x1440",
    "bannerImage": "/assets/web/banners/web-bn-avengers-131myv.jpg",
    "prompt": "Ultra-wide Stark Tower Arc Reactor Night Discord profile banner (2560x1440 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-xlp9gv",
    "title": "Avengers Infinity Battle Horizon",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 2560x1440",
    "bannerImage": "/assets/web/banners/web-bn-avengers-xlp9gv.jpg",
    "prompt": "Ultra-wide Avengers Infinity Battle Horizon Discord profile banner (2560x1440 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-wy69oq",
    "title": "Thor Stormbreaker Thunder Sky",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#660000",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-avengers-wy69oq.jpg",
    "prompt": "Ultra-wide Thor Stormbreaker Thunder Sky Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-q6lokd",
    "title": "Captain America Shield Valor",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 2560x1440",
    "bannerImage": "/assets/web/banners/web-bn-avengers-q6lokd.jpg",
    "prompt": "Ultra-wide Captain America Shield Valor Discord profile banner (2560x1440 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-1kp5vg",
    "title": "Marvel Heroes Twilight",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 3840x1608",
    "bannerImage": "/assets/web/banners/web-bn-avengers-1kp5vg.jpg",
    "prompt": "Ultra-wide Marvel Heroes Twilight Discord profile banner (3840x1608 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-q67oel",
    "title": "Iron Man Mark 85 Flight",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#660000",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-avengers-q67oel.jpg",
    "prompt": "Ultra-wide Iron Man Mark 85 Flight Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-wyzxkr",
    "title": "Iron Man Armor HUD Glow",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 2560x1440",
    "bannerImage": "/assets/web/banners/web-bn-avengers-wyzxkr.jpg",
    "prompt": "Ultra-wide Iron Man Armor HUD Glow Discord profile banner (2560x1440 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-avengers-p21383",
    "title": "Iron Man Repulsor Dusk",
    "universe": "avengers",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-avengers-p21383.jpg",
    "prompt": "Ultra-wide Iron Man Repulsor Dusk Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-spiderverse-zm825o",
    "title": "Spider-Man City Swing Dusk",
    "universe": "spiderverse",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#333399",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3129x1760",
    "bannerImage": "/assets/web/banners/web-bn-spiderverse-zm825o.jpg",
    "prompt": "Ultra-wide Spider-Man City Swing Dusk Discord profile banner (3129x1760 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-spiderverse-9d8j98",
    "title": "Spider-Verse Brooklyn Leap",
    "universe": "spiderverse",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#999999",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 6000x3375",
    "bannerImage": "/assets/web/banners/web-bn-spiderverse-9d8j98.jpg",
    "prompt": "Ultra-wide Spider-Verse Brooklyn Leap Discord profile banner (6000x3375 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-spiderverse-pkmpmm",
    "title": "Spider-Man Neon Rooftop",
    "universe": "spiderverse",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#66cccc",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-spiderverse-pkmpmm.jpg",
    "prompt": "Ultra-wide Spider-Man Neon Rooftop Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-spiderverse-x6jo5o",
    "title": "Miles Morales Multiverse Glitch",
    "universe": "spiderverse",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 7680x4320",
    "bannerImage": "/assets/web/banners/web-bn-spiderverse-x6jo5o.jpg",
    "prompt": "Ultra-wide Miles Morales Multiverse Glitch Discord profile banner (7680x4320 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-spiderverse-3l5m1d",
    "title": "Symbiote Spider Midnight",
    "universe": "spiderverse",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 7680x4320",
    "bannerImage": "/assets/web/banners/web-bn-spiderverse-3l5m1d.jpg",
    "prompt": "Ultra-wide Symbiote Spider Midnight Discord profile banner (7680x4320 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-spiderverse-83ow1j",
    "title": "Spider-Man Crimson Skyline",
    "universe": "spiderverse",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#abbcda",
    "secondaryColor": "#333399",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-spiderverse-83ow1j.jpg",
    "prompt": "Ultra-wide Spider-Man Crimson Skyline Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-starwars-kx5v57",
    "title": "Star Wars Galactic Fleet Horizon",
    "universe": "starwars",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 4074x2292",
    "bannerImage": "/assets/web/banners/web-bn-starwars-kx5v57.jpg",
    "prompt": "Ultra-wide Star Wars Galactic Fleet Horizon Discord profile banner (4074x2292 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-starwars-0p6qe3",
    "title": "Darth Vader Crimson Saber Mist",
    "universe": "starwars",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-starwars-0p6qe3.jpg",
    "prompt": "Ultra-wide Darth Vader Crimson Saber Mist Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-starwars-64ylk0",
    "title": "Mandalorian Outer Rim Dusk",
    "universe": "starwars",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-starwars-64ylk0.jpg",
    "prompt": "Ultra-wide Mandalorian Outer Rim Dusk Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-starwars-q68mxl",
    "title": "Star Destroyer Hyperspace",
    "universe": "starwars",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#996633",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-starwars-q68mxl.jpg",
    "prompt": "Ultra-wide Star Destroyer Hyperspace Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-starwars-42p9qy",
    "title": "Jedi Temple Twilight",
    "universe": "starwars",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#996633",
    "vfxLabel": "Web HD · 2500x1406",
    "bannerImage": "/assets/web/banners/web-bn-starwars-42p9qy.jpg",
    "prompt": "Ultra-wide Jedi Temple Twilight Discord profile banner (2500x1406 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-starwars-je866m",
    "title": "Tatooine Twin Suns Horizon",
    "universe": "starwars",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 7680x4320",
    "bannerImage": "/assets/web/banners/web-bn-starwars-je866m.jpg",
    "prompt": "Ultra-wide Tatooine Twin Suns Horizon Discord profile banner (7680x4320 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-starwars-28j5dm",
    "title": "Sith Lord Obsidian Shadow",
    "universe": "starwars",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#999999",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-starwars-28j5dm.jpg",
    "prompt": "Ultra-wide Sith Lord Obsidian Shadow Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-disney-yq56d7",
    "title": "Disney Fairytale Castle Night",
    "universe": "disney",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#abbcda",
    "secondaryColor": "#cccccc",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-disney-yq56d7.jpg",
    "prompt": "Ultra-wide Disney Fairytale Castle Night Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-disney-wezlyq",
    "title": "Magic Kingdom Fireworks Reflection",
    "universe": "disney",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 5120x2880",
    "bannerImage": "/assets/web/banners/web-bn-disney-wezlyq.jpg",
    "prompt": "Ultra-wide Magic Kingdom Fireworks Reflection Discord profile banner (5120x2880 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-disney-49kzlw",
    "title": "Enchanted Storybook Spires",
    "universe": "disney",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#ffffff",
    "secondaryColor": "#e7d8b1",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-disney-49kzlw.jpg",
    "prompt": "Ultra-wide Enchanted Storybook Spires Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-disney-rd8r2q",
    "title": "Disney Starlight Twilight",
    "universe": "disney",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#666600",
    "secondaryColor": "#66cccc",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-disney-rd8r2q.jpg",
    "prompt": "Ultra-wide Disney Starlight Twilight Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-disney-kxg3w7",
    "title": "Pixar Up Floating Balloons",
    "universe": "disney",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#999999",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 4480x2520",
    "bannerImage": "/assets/web/banners/web-bn-disney-kxg3w7.jpg",
    "prompt": "Ultra-wide Pixar Up Floating Balloons Discord profile banner (4480x2520 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-disney-dpr3mj",
    "title": "Pixar Wall-E Starry Cosmos",
    "universe": "disney",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#ea4c88",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-disney-dpr3mj.jpg",
    "prompt": "Ultra-wide Pixar Wall-E Starry Cosmos Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-disney-4g7mol",
    "title": "Pixar Toy Story Clouds",
    "universe": "disney",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#ffffff",
    "secondaryColor": "#999999",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-disney-4g7mol.jpg",
    "prompt": "Ultra-wide Pixar Toy Story Clouds Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-g7leed",
    "title": "Batman Rainy Gotham Rooftop",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 4500x2532",
    "bannerImage": "/assets/web/banners/web-bn-batman-g7leed.jpg",
    "prompt": "Ultra-wide Batman Rainy Gotham Rooftop Discord profile banner (4500x2532 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-ymvrjl",
    "title": "Dark Knight Arkham Shadows",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-batman-ymvrjl.jpg",
    "prompt": "Ultra-wide Dark Knight Arkham Shadows Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-m96d8m",
    "title": "Batman Bat-Signal Storm",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-batman-m96d8m.jpg",
    "prompt": "Ultra-wide Batman Bat-Signal Storm Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-qrlwkl",
    "title": "Batmobile Midnight Pursuit",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#cccccc",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-batman-qrlwkl.jpg",
    "prompt": "Ultra-wide Batmobile Midnight Pursuit Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-o3dx2l",
    "title": "Dark Knight Neon Silhouette",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#660000",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-batman-o3dx2l.jpg",
    "prompt": "Ultra-wide Dark Knight Neon Silhouette Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-l3yzor",
    "title": "Batman Gargoyle Overlook",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-batman-l3yzor.jpg",
    "prompt": "Ultra-wide Batman Gargoyle Overlook Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-73xgpv",
    "title": "Gotham City Gothic Towers",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-batman-73xgpv.jpg",
    "prompt": "Ultra-wide Gotham City Gothic Towers Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-batman-2epwqm",
    "title": "Gotham Rain Noir Skyline",
    "universe": "batman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 4096x2304",
    "bannerImage": "/assets/web/banners/web-bn-batman-2epwqm.jpg",
    "prompt": "Ultra-wide Gotham Rain Noir Skyline Discord profile banner (4096x2304 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-dpgdp3",
    "title": "Superman Metropolis Golden Flight",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-superman-dpgdp3.jpg",
    "prompt": "Ultra-wide Superman Metropolis Golden Flight Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-6lld66",
    "title": "Man of Steel Dawn Horizon",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-superman-6lld66.jpg",
    "prompt": "Ultra-wide Man of Steel Dawn Horizon Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-vqqe28",
    "title": "Kryptonian Solar Crest Sky",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#996633",
    "vfxLabel": "Web HD · 3252x1830",
    "bannerImage": "/assets/web/banners/web-bn-superman-vqqe28.jpg",
    "prompt": "Ultra-wide Kryptonian Solar Crest Sky Discord profile banner (3252x1830 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-0p8k63",
    "title": "Superman Cloud Break Sunset",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-superman-0p8k63.jpg",
    "prompt": "Ultra-wide Superman Cloud Break Sunset Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-73rzx3",
    "title": "Fortress of Solitude Light",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#660000",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-superman-73rzx3.jpg",
    "prompt": "Ultra-wide Fortress of Solitude Light Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-48kxvk",
    "title": "Justice League Watchtower",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#cccccc",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-superman-48kxvk.jpg",
    "prompt": "Ultra-wide Justice League Watchtower Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-nr7ymq",
    "title": "DC Heroes Storm Assembly",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#333399",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-superman-nr7ymq.jpg",
    "prompt": "Ultra-wide DC Heroes Storm Assembly Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-superman-4d8eqg",
    "title": "The Flash & League Skyline",
    "universe": "superman",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#ffffff",
    "secondaryColor": "#cccccc",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-superman-4d8eqg.jpg",
    "prompt": "Ultra-wide The Flash & League Skyline Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-96jl7d",
    "title": "Hogwarts Castle Starry Lake",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-wb-96jl7d.jpg",
    "prompt": "Ultra-wide Hogwarts Castle Starry Lake Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-965q9d",
    "title": "Wizarding World Night Spires",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#996633",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-wb-965q9d.jpg",
    "prompt": "Ultra-wide Wizarding World Night Spires Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-575d77",
    "title": "Hogwarts Express Highlands",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#e7d8b1",
    "secondaryColor": "#cccccc",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-wb-575d77.jpg",
    "prompt": "Ultra-wide Hogwarts Express Highlands Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-z8d89g",
    "title": "Diagon Alley Magic Lanterns",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#333399",
    "vfxLabel": "Web HD · 7680x4320",
    "bannerImage": "/assets/web/banners/web-bn-wb-z8d89g.jpg",
    "prompt": "Ultra-wide Diagon Alley Magic Lanterns Discord profile banner (7680x4320 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-xlv6y3",
    "title": "Patronus Forest Moonlight",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#333399",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-wb-xlv6y3.jpg",
    "prompt": "Ultra-wide Patronus Forest Moonlight Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-3zgz2y",
    "title": "The Matrix Emerald Code Grid",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#336600",
    "vfxLabel": "Web HD · 5120x2880",
    "bannerImage": "/assets/web/banners/web-bn-wb-3zgz2y.jpg",
    "prompt": "Ultra-wide The Matrix Emerald Code Grid Discord profile banner (5120x2880 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-jxyopy",
    "title": "Matrix Digital Rain Horizon",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#336600",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-wb-jxyopy.jpg",
    "prompt": "Ultra-wide Matrix Digital Rain Horizon Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-exrqrr",
    "title": "Dune Arrakis Desert Sunset",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#333399",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-wb-exrqrr.jpg",
    "prompt": "Ultra-wide Dune Arrakis Desert Sunset Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-wb-y8o51x",
    "title": "Arrakis Spice Sands Dusk",
    "universe": "wb",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#333399",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-wb-y8o51x.jpg",
    "prompt": "Ultra-wide Arrakis Spice Sands Dusk Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-anime-285e6x",
    "title": "Anime Twilight Shrine Skyline",
    "universe": "anime",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#999999",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-anime-285e6x.jpg",
    "prompt": "Ultra-wide Anime Twilight Shrine Skyline Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-anime-r2g7rm",
    "title": "Neon Tokyo Cyberpunk Night",
    "universe": "anime",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#333399",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 2560x1440",
    "bannerImage": "/assets/web/banners/web-bn-anime-r2g7rm.jpg",
    "prompt": "Ultra-wide Neon Tokyo Cyberpunk Night Discord profile banner (2560x1440 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-anime-72rd8e",
    "title": "Sakura Moonlit Ridge",
    "universe": "anime",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#333399",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-anime-72rd8e.jpg",
    "prompt": "Ultra-wide Sakura Moonlit Ridge Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-anime-e7kpl8",
    "title": "Shonen Starry Cloud Horizon",
    "universe": "anime",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#ea4c88",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-anime-e7kpl8.jpg",
    "prompt": "Ultra-wide Shonen Starry Cloud Horizon Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-anime-l8vp7y",
    "title": "Floating Sky Island Dusk",
    "universe": "anime",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#999999",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-anime-l8vp7y.jpg",
    "prompt": "Ultra-wide Floating Sky Island Dusk Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-anime-13mk9v",
    "title": "Cyber Anime Rain Street",
    "universe": "anime",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 1920x1080",
    "bannerImage": "/assets/web/banners/web-bn-anime-13mk9v.jpg",
    "prompt": "Ultra-wide Cyber Anime Rain Street Discord profile banner (1920x1080 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-vicecity-l8v3ey",
    "title": "Synthwave Neon Grid Sunset",
    "universe": "vicecity",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 4000x1691",
    "bannerImage": "/assets/web/banners/web-bn-vicecity-l8v3ey.jpg",
    "prompt": "Ultra-wide Synthwave Neon Grid Sunset Discord profile banner (4000x1691 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-vicecity-pkr6mp",
    "title": "Cyberpunk Palm Coast Night",
    "universe": "vicecity",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#424153",
    "secondaryColor": "#000000",
    "vfxLabel": "Web HD · 4800x2700",
    "bannerImage": "/assets/web/banners/web-bn-vicecity-pkr6mp.jpg",
    "prompt": "Ultra-wide Cyberpunk Palm Coast Night Discord profile banner (4800x2700 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-vicecity-p8j29p",
    "title": "Outrun Retro Horizon",
    "universe": "vicecity",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#000000",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-vicecity-p8j29p.jpg",
    "prompt": "Ultra-wide Outrun Retro Horizon Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "web-bn-vicecity-xloqgv",
    "title": "Neon Highway Midnight",
    "universe": "vicecity",
    "category": "banner",
    "ratio": "16:9",
    "primaryColor": "#663399",
    "secondaryColor": "#424153",
    "vfxLabel": "Web HD · 3840x2160",
    "bannerImage": "/assets/web/banners/web-bn-vicecity-xloqgv.jpg",
    "prompt": "Ultra-wide Neon Highway Midnight Discord profile banner (3840x2160 web artwork) tuned for dark profile cards."
  },
  {
    "id": "frame-mark85-ring",
    "title": "Iron Man Mark 85 Arc-Titanium Ring",
    "universe": "avengers",
    "primaryColor": "#38BDF8",
    "secondaryColor": "#B91C1C",
    "vfxLabel": "Volumetric arc plasma & titanium",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Iron Man Mark 85 Arc-Titanium Ring Discord avatar decoration, 1:1 square, Volumetric arc plasma & titanium, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-cap-shield",
    "title": "Captain America Vibranium Star-Shield Ring",
    "universe": "avengers",
    "primaryColor": "#EF4444",
    "secondaryColor": "#2563EB",
    "vfxLabel": "Brushed vibranium & silver star",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Captain America Vibranium Star-Shield Ring Discord avatar decoration, 1:1 square, Brushed vibranium & silver star, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-thor-storm",
    "title": "Thor Stormbreaker Uru Lightning Ring",
    "universe": "avengers",
    "primaryColor": "#38BDF8",
    "secondaryColor": "#64748B",
    "vfxLabel": "Crackling Bifrost thunderbolts",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Thor Stormbreaker Uru Lightning Ring Discord avatar decoration, 1:1 square, Crackling Bifrost thunderbolts, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-scarlet-hex",
    "title": "Scarlet Witch Chaos Hex Crown Ring",
    "universe": "avengers",
    "primaryColor": "#E11D48",
    "secondaryColor": "#4C0519",
    "vfxLabel": "Crimson chaos magic wisps",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Scarlet Witch Chaos Hex Crown Ring Discord avatar decoration, 1:1 square, Crimson chaos magic wisps, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-strange-portal",
    "title": "Doctor Strange Eldritch Sling-Ring",
    "universe": "avengers",
    "primaryColor": "#FB923C",
    "secondaryColor": "#FDE047",
    "vfxLabel": "Spinning golden spark mandala",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Doctor Strange Eldritch Sling-Ring Discord avatar decoration, 1:1 square, Spinning golden spark mandala, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-spiderverse-glitch",
    "title": "Spider-Verse Chromatic Glitch Web Ring",
    "universe": "spiderverse",
    "primaryColor": "#EF4444",
    "secondaryColor": "#38BDF8",
    "vfxLabel": "Chromatic halftone & web glitch",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Spider-Verse Chromatic Glitch Web Ring Discord avatar decoration, 1:1 square, Chromatic halftone & web glitch, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-noir-katana",
    "title": "Deadpool Noir Monochrome Katana Ring",
    "universe": "spiderverse",
    "primaryColor": "#E2E8F0",
    "secondaryColor": "#18181B",
    "vfxLabel": "Monochrome steel glint & katanas",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Deadpool Noir Monochrome Katana Ring Discord avatar decoration, 1:1 square, Monochrome steel glint & katanas, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-symbiote-tux",
    "title": "Symbiote Black-Tie Chrome Ring",
    "universe": "spiderverse",
    "primaryColor": "#F8FAFC",
    "secondaryColor": "#0F172A",
    "vfxLabel": "Liquid monochrome tendrils & bow",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Symbiote Black-Tie Chrome Ring Discord avatar decoration, 1:1 square, Liquid monochrome tendrils & bow, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-plush-cozy",
    "title": "Web & Ribbon Plushie Crossover Ring",
    "universe": "spiderverse",
    "primaryColor": "#F472B6",
    "secondaryColor": "#EF4444",
    "vfxLabel": "Pastel bow & spider-web trim",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Web & Ribbon Plushie Crossover Ring Discord avatar decoration, 1:1 square, Pastel bow & spider-web trim, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-spider-2099",
    "title": "Spider-Man 2099 Laser-Web Hologram Ring",
    "universe": "spiderverse",
    "primaryColor": "#EF4444",
    "secondaryColor": "#1D4ED8",
    "vfxLabel": "Cobalt armor & laser-red webs",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Spider-Man 2099 Laser-Web Hologram Ring Discord avatar decoration, 1:1 square, Cobalt armor & laser-red webs, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-spider-gwen",
    "title": "Ghost-Spider Watercolor Magenta-Teal Ring",
    "universe": "spiderverse",
    "primaryColor": "#EC4899",
    "secondaryColor": "#2DD4BF",
    "vfxLabel": "Pastel watercolor & hood trim",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Ghost-Spider Watercolor Magenta-Teal Ring Discord avatar decoration, 1:1 square, Pastel watercolor & hood trim, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-beskar-ring",
    "title": "Mandalorian Forged Damascus Beskar Ring",
    "universe": "starwars",
    "primaryColor": "#94A3B8",
    "secondaryColor": "#F59E0B",
    "vfxLabel": "Damascus steel ripples & visor",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Mandalorian Forged Damascus Beskar Ring Discord avatar decoration, 1:1 square, Damascus steel ripples & visor, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-vader-kyber",
    "title": "Darth Vader Cracked Crimson Kyber Ring",
    "universe": "starwars",
    "primaryColor": "#EF4444",
    "secondaryColor": "#09090B",
    "vfxLabel": "Volatile Sith plasma & obsidian",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Darth Vader Cracked Crimson Kyber Ring Discord avatar decoration, 1:1 square, Volatile Sith plasma & obsidian, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-jedi-twin",
    "title": "Jedi Guardian Twin-Saber Balance Ring",
    "universe": "starwars",
    "primaryColor": "#38BDF8",
    "secondaryColor": "#10B981",
    "vfxLabel": "Blue & emerald plasma harmony",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Jedi Guardian Twin-Saber Balance Ring Discord avatar decoration, 1:1 square, Blue & emerald plasma harmony, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-imperial-hud",
    "title": "X-Wing & TIE Tactical Targeting HUD Ring",
    "universe": "starwars",
    "primaryColor": "#38BDF8",
    "secondaryColor": "#475569",
    "vfxLabel": "Holographic reticle scan arcs",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "X-Wing & TIE Tactical Targeting HUD Ring Discord avatar decoration, 1:1 square, Holographic reticle scan arcs, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-rebel-starbird",
    "title": "Rebel Alliance Starbird Flame Ring",
    "universe": "starwars",
    "primaryColor": "#F97316",
    "secondaryColor": "#FDE047",
    "vfxLabel": "Weathered flight-suit orange",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Rebel Alliance Starbird Flame Ring Discord avatar decoration, 1:1 square, Weathered flight-suit orange, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-disney-pixie",
    "title": "Disney Royal Pixie Dust & Starlight Ring",
    "universe": "disney",
    "primaryColor": "#FBBF24",
    "secondaryColor": "#2563EB",
    "vfxLabel": "Orbiting golden pixie dust",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Disney Royal Pixie Dust & Starlight Ring Discord avatar decoration, 1:1 square, Orbiting golden pixie dust, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-frozen-crown",
    "title": "Arendelle Snowflake Crystal Crown Ring",
    "universe": "disney",
    "primaryColor": "#7DD3FC",
    "secondaryColor": "#C084FC",
    "vfxLabel": "Faceted ice crystals & shimmer",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Arendelle Snowflake Crystal Crown Ring Discord avatar decoration, 1:1 square, Faceted ice crystals & shimmer, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-stitch-ohana",
    "title": "Lilo & Stitch Tropical Hibiscus Ring",
    "universe": "disney",
    "primaryColor": "#38BDF8",
    "secondaryColor": "#FB7185",
    "vfxLabel": "Ocean wave & coral hibiscus",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Lilo & Stitch Tropical Hibiscus Ring Discord avatar decoration, 1:1 square, Ocean wave & coral hibiscus, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-lantern-magic",
    "title": "Golden Sun-Drop Floating Lantern Ring",
    "universe": "disney",
    "primaryColor": "#FDE047",
    "secondaryColor": "#9333EA",
    "vfxLabel": "Warm lantern glow & royal violet",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Golden Sun-Drop Floating Lantern Ring Discord avatar decoration, 1:1 square, Warm lantern glow & royal violet, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-batsignal-gold",
    "title": "Gotham Golden Searchlight Bat-Signal Ring",
    "universe": "batman",
    "primaryColor": "#FBBF24",
    "secondaryColor": "#18181B",
    "vfxLabel": "Searchlight beam & matte stealth",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Gotham Golden Searchlight Bat-Signal Ring Discord avatar decoration, 1:1 square, Searchlight beam & matte stealth, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-arkham-carbon",
    "title": "Arkham Carbon-Kevlar Tactical Armor Ring",
    "universe": "batman",
    "primaryColor": "#64748B",
    "secondaryColor": "#F59E0B",
    "vfxLabel": "Carbon weave & amber sonar",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Arkham Carbon-Kevlar Tactical Armor Ring Discord avatar decoration, 1:1 square, Carbon weave & amber sonar, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-batman-beyond",
    "title": "Batman Beyond Crimson Cyber-Wing Ring",
    "universe": "batman",
    "primaryColor": "#EF4444",
    "secondaryColor": "#09090B",
    "vfxLabel": "Stealth obsidian & neon crimson",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Batman Beyond Crimson Cyber-Wing Ring Discord avatar decoration, 1:1 square, Stealth obsidian & neon crimson, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-gotham-gargoyle",
    "title": "Nightwing Bludhaven Electric-Blue Ring",
    "universe": "batman",
    "primaryColor": "#38BDF8",
    "secondaryColor": "#0F172A",
    "vfxLabel": "Cobalt wing chevron & spark",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Nightwing Bludhaven Electric-Blue Ring Discord avatar decoration, 1:1 square, Cobalt wing chevron & spark, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-superman-solar",
    "title": "Superman Kryptonian Solar-Gold Crest Ring",
    "universe": "superman",
    "primaryColor": "#FBBF24",
    "secondaryColor": "#DC2626",
    "vfxLabel": "Royal cobalt, crimson & sun-gold",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Superman Kryptonian Solar-Gold Crest Ring Discord avatar decoration, 1:1 square, Royal cobalt, crimson & sun-gold, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-fortress-crystal",
    "title": "Fortress of Solitude Prism Crystal Ring",
    "universe": "superman",
    "primaryColor": "#7DD3FC",
    "secondaryColor": "#E0F2FE",
    "vfxLabel": "Refractive arctic prism shards",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Fortress of Solitude Prism Crystal Ring Discord avatar decoration, 1:1 square, Refractive arctic prism shards, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-speedforce-bolt",
    "title": "The Flash Speed Force Lightning Bolt Ring",
    "universe": "superman",
    "primaryColor": "#FACC15",
    "secondaryColor": "#DC2626",
    "vfxLabel": "Orbiting crimson-gold lightning",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "The Flash Speed Force Lightning Bolt Ring Discord avatar decoration, 1:1 square, Orbiting crimson-gold lightning, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-lantern-emerald",
    "title": "Green Lantern Willpower Construct Ring",
    "universe": "superman",
    "primaryColor": "#10B981",
    "secondaryColor": "#6EE7B7",
    "vfxLabel": "Hard-light emerald energy ring",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Green Lantern Willpower Construct Ring Discord avatar decoration, 1:1 square, Hard-light emerald energy ring, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-hogwarts-gold",
    "title": "Wizarding Antique Brass & House Crest Ring",
    "universe": "wb",
    "primaryColor": "#F59E0B",
    "secondaryColor": "#7F1D1D",
    "vfxLabel": "Floating golden candles & brass",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Wizarding Antique Brass & House Crest Ring Discord avatar decoration, 1:1 square, Floating golden candles & brass, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-patronus-silver",
    "title": "Ethereal Silver Patronus Mist Ring",
    "universe": "wb",
    "primaryColor": "#7DD3FC",
    "secondaryColor": "#E0F2FE",
    "vfxLabel": "Luminous silver-blue spell mist",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Ethereal Silver Patronus Mist Ring Discord avatar decoration, 1:1 square, Luminous silver-blue spell mist, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-matrix-code",
    "title": "Matrix Cascading Emerald Code Ring",
    "universe": "wb",
    "primaryColor": "#22C55E",
    "secondaryColor": "#052E16",
    "vfxLabel": "Neon emerald cyber-matrix glyphs",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Matrix Cascading Emerald Code Ring Discord avatar decoration, 1:1 square, Neon emerald cyber-matrix glyphs, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-arrakis-spice",
    "title": "Arrakis Brushed Brass & Spice-Blue Ring",
    "universe": "wb",
    "primaryColor": "#D97706",
    "secondaryColor": "#38BDF8",
    "vfxLabel": "Desert brass & glowing blue spice",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Arrakis Brushed Brass & Spice-Blue Ring Discord avatar decoration, 1:1 square, Desert brass & glowing blue spice, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-void-singularity",
    "title": "Hollow Purple Void Singularity Ring",
    "universe": "anime",
    "primaryColor": "#C084FC",
    "secondaryColor": "#3B82F6",
    "vfxLabel": "Gravitational violet-blue lensing",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Hollow Purple Void Singularity Ring Discord avatar decoration, 1:1 square, Gravitational violet-blue lensing, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-wisteria-petal",
    "title": "Wisteria Moon & Katana Blossom Ring",
    "universe": "anime",
    "primaryColor": "#D8B4FE",
    "secondaryColor": "#EC4899",
    "vfxLabel": "Drifting wisteria petals & moon",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Wisteria Moon & Katana Blossom Ring Discord avatar decoration, 1:1 square, Drifting wisteria petals & moon, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-shonen-aura",
    "title": "Super Shonen Golden Spirit Flame Ring",
    "universe": "anime",
    "primaryColor": "#FACC15",
    "secondaryColor": "#F97316",
    "vfxLabel": "Blazing golden ki aura & sparks",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Super Shonen Golden Spirit Flame Ring Discord avatar decoration, 1:1 square, Blazing golden ki aura & sparks, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-elden-rune",
    "title": "Shattered Golden Order Rune Ring",
    "universe": "anime",
    "primaryColor": "#F59E0B",
    "secondaryColor": "#451A03",
    "vfxLabel": "Molten gold runes & rising ash",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Shattered Golden Order Rune Ring Discord avatar decoration, 1:1 square, Molten gold runes & rising ash, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-tron-disc",
    "title": "TRON Legacy Obsidian Identity Disc Ring",
    "universe": "anime",
    "primaryColor": "#06B6D4",
    "secondaryColor": "#0F172A",
    "vfxLabel": "Electric-cyan glass light-ribbon",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "TRON Legacy Obsidian Identity Disc Ring Discord avatar decoration, 1:1 square, Electric-cyan glass light-ribbon, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-winter-frost",
    "title": "Aurora Frost & Ice Crystal Ring",
    "universe": "winter",
    "primaryColor": "#34D399",
    "secondaryColor": "#EC4899",
    "vfxLabel": "Pink-emerald aurora & snowflakes",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Aurora Frost & Ice Crystal Ring Discord avatar decoration, 1:1 square, Pink-emerald aurora & snowflakes, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-winter-lights",
    "title": "Evergreen Fairy Lights & Red Bow Ring",
    "universe": "winter",
    "primaryColor": "#F59E0B",
    "secondaryColor": "#DC2626",
    "vfxLabel": "Warm fairy lights & velvet bow",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Evergreen Fairy Lights & Red Bow Ring Discord avatar decoration, 1:1 square, Warm fairy lights & velvet bow, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-pixel-snow",
    "title": "Pixel-Art Twilight Snowflakes Ring",
    "universe": "winter",
    "primaryColor": "#C084FC",
    "secondaryColor": "#FDE047",
    "vfxLabel": "16-bit lavender sunset snow",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Pixel-Art Twilight Snowflakes Ring Discord avatar decoration, 1:1 square, 16-bit lavender sunset snow, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-vice-sunset",
    "title": "Vice City Neon Palm & Sunset Ring",
    "universe": "vicecity",
    "primaryColor": "#F472B6",
    "secondaryColor": "#FB923C",
    "vfxLabel": "Neon magenta-amber sunset pulse",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Vice City Neon Palm & Sunset Ring Discord avatar decoration, 1:1 square, Neon magenta-amber sunset pulse, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  },
  {
    "id": "frame-outrun-chrome",
    "title": "Outrun Silver Chrome & Laser Grid Ring",
    "universe": "vicecity",
    "primaryColor": "#38BDF8",
    "secondaryColor": "#EC4899",
    "vfxLabel": "Liquid chrome & synthwave rim",
    "category": "frame",
    "ratio": "1:1",
    "prompt": "Outrun Silver Chrome & Laser Grid Ring Discord avatar decoration, 1:1 square, Liquid chrome & synthwave rim, inner 65% circle and outer corners solid pure white (#FFFFFF)."
  }
];

export const AVATAR_PRESETS_DATA: AvatarPreset[] = [
  {
    "id": "miles-snow",
    "name": "Miles Morales Snow",
    "universe": "spiderverse",
    "src": "/assets/aistudio/miles-morales-santa-hat-snow_868c93fa.jpeg",
    "fallbackBg": "#172554"
  },
  {
    "id": "symbiote-tux",
    "name": "Symbiote Tuxedo",
    "universe": "spiderverse",
    "src": "/assets/aistudio/spider-man-black-mask-tuxedo-marvel_986bec42.jpeg",
    "fallbackBg": "#1E293B"
  },
  {
    "id": "deadpool-noir",
    "name": "Deadpool Noir",
    "universe": "spiderverse",
    "src": "/assets/aistudio/deadpool-noir-mask-katanas-marvel_5efd2cc5.jpeg",
    "fallbackBg": "#18181B"
  },
  {
    "id": "festive-spidey",
    "name": "Festive Spider-Man",
    "universe": "spiderverse",
    "src": "/assets/aistudio/spider-man-santa-hat-marvel-christmas_d482e709.jpeg",
    "fallbackBg": "#7F1D1D"
  },
  {
    "id": "spidey-kitty-plush",
    "name": "Spidey & Kitty Plush",
    "universe": "winter",
    "src": "/assets/aistudio/spiderman-hello-kitty-plush-crossover_d0e4a244.jpeg",
    "fallbackBg": "#3F3F46"
  },
  {
    "id": "outrun-gt",
    "name": "Outrun Silver GT",
    "universe": "vicecity",
    "src": "/assets/aistudio/silver-sports-car-palm-coast-sunset_2cd2715e.webp",
    "fallbackBg": "#831843"
  },
  {
    "id": "web-av-346-iron-man",
    "name": "Iron Man",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-346-iron-man.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-149-captain-america",
    "name": "Captain America",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-149-captain-america.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-659-thor",
    "name": "Thor",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-659-thor.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-332-hulk",
    "name": "Hulk",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-332-hulk.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-107-black-widow",
    "name": "Black Widow",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-107-black-widow.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-313-hawkeye",
    "name": "Hawkeye",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-313-hawkeye.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-579-scarlet-witch",
    "name": "Scarlet Witch",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-579-scarlet-witch.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-226-doctor-strange",
    "name": "Doctor Strange",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-226-doctor-strange.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-106-black-panther",
    "name": "Black Panther",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-106-black-panther.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-414-loki",
    "name": "Loki",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-414-loki.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-655-thanos",
    "name": "Thanos",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-655-thanos.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-697-vision",
    "name": "Vision",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-697-vision.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-30-ant-man",
    "name": "Ant-Man",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-30-ant-man.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-717-wolverine",
    "name": "Wolverine",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-717-wolverine.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-630-star-lord",
    "name": "Star-Lord",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-630-star-lord.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-303-groot",
    "name": "Groot",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-303-groot.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-156-captain-marvel",
    "name": "Captain Marvel",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-156-captain-marvel.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-714-winter-soldier",
    "name": "Winter Soldier",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-714-winter-soldier.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-620-spider-man",
    "name": "Spider-Man",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-620-spider-man.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-619-spider-gwen",
    "name": "Spider-Gwen",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-619-spider-gwen.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-687-venom",
    "name": "Venom",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-687-venom.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-162-carnage",
    "name": "Carnage",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-162-carnage.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-299-green-goblin",
    "name": "Green Goblin",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-299-green-goblin.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-479-mysterio",
    "name": "Mysterio",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-479-mysterio.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-213-deadpool",
    "name": "Deadpool",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-213-deadpool.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-225-doctor-octopus",
    "name": "Doctor Octopus",
    "universe": "spiderverse",
    "src": "/assets/web/avatars/web-av-225-doctor-octopus.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-208-darth-vader",
    "name": "Darth Vader",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-208-darth-vader.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-418-luke-skywalker",
    "name": "Luke Skywalker",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-418-luke-skywalker.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-729-yoda",
    "name": "Yoda",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-729-yoda.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-127-boba-fett",
    "name": "Boba Fett",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-127-boba-fett.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-307-han-solo",
    "name": "Han Solo",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-307-han-solo.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-207-darth-maul",
    "name": "Darth Maul",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-207-darth-maul.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-398-kylo-ren",
    "name": "Kylo Ren",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-398-kylo-ren.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-555-rey",
    "name": "Rey",
    "universe": "starwars",
    "src": "/assets/web/avatars/web-av-555-rey.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-69-batman",
    "name": "Batman",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-69-batman.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-491-nightwing",
    "name": "Nightwing",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-491-nightwing.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-370-joker",
    "name": "Joker",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-370-joker.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-309-harley-quinn",
    "name": "Harley Quinn",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-309-harley-quinn.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-165-catwoman",
    "name": "Catwoman",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-165-catwoman.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-546-red-hood",
    "name": "Red Hood",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-546-red-hood.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-561-robin",
    "name": "Robin",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-561-robin.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-60-bane",
    "name": "Bane",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-60-bane.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-63-batgirl",
    "name": "Batgirl",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-63-batgirl.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-576-scarecrow",
    "name": "Scarecrow",
    "universe": "batman",
    "src": "/assets/web/avatars/web-av-576-scarecrow.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-644-superman",
    "name": "Superman",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-644-superman.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-643-supergirl",
    "name": "Supergirl",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-643-supergirl.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-263-flash",
    "name": "Flash",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-263-flash.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-720-wonder-woman",
    "name": "Wonder Woman",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-720-wonder-woman.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-38-aquaman",
    "name": "Aquaman",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-38-aquaman.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-194-cyborg",
    "name": "Cyborg",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-194-cyborg.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-204-darkseid",
    "name": "Darkseid",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-204-darkseid.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-216-deathstroke",
    "name": "Deathstroke",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-216-deathstroke.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-310-harry-potter",
    "name": "Harry Potter",
    "universe": "wb",
    "src": "/assets/web/avatars/web-av-310-harry-potter.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-287-godzilla",
    "name": "Godzilla",
    "universe": "wb",
    "src": "/assets/web/avatars/web-av-287-godzilla.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-289-goku",
    "name": "Goku",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-289-goku.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-686-vegeta",
    "name": "Vegeta",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-686-vegeta.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-485-naruto-uzumaki",
    "name": "Naruto Uzumaki",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-485-naruto-uzumaki.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-502-one-punch-man",
    "name": "One Punch Man",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-502-one-punch-man.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-476-mr-incredible",
    "name": "Mr Incredible",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-476-mr-incredible.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-236-elastigirl",
    "name": "Elastigirl",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-236-elastigirl.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-209-dash",
    "name": "Dash",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-209-dash.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-696-violet-parr",
    "name": "Violet Parr",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-696-violet-parr.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-351-jack-jack",
    "name": "Jack-Jack",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-351-jack-jack.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-341-indiana-jones",
    "name": "Indiana Jones",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-341-indiana-jones.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-306-hal-jordan",
    "name": "Hal Jordan",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-306-hal-jordan.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-298-green-arrow",
    "name": "Green Arrow",
    "universe": "superman",
    "src": "/assets/web/avatars/web-av-298-green-arrow.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-574-sauron",
    "name": "Sauron",
    "universe": "wb",
    "src": "/assets/web/avatars/web-av-574-sauron.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-389-king-kong",
    "name": "King Kong",
    "universe": "wb",
    "src": "/assets/web/avatars/web-av-389-king-kong.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-581-scorpion",
    "name": "Scorpion",
    "universe": "wb",
    "src": "/assets/web/avatars/web-av-581-scorpion.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-78-ben-10",
    "name": "Ben 10",
    "universe": "wb",
    "src": "/assets/web/avatars/web-av-78-ben-10.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-11-agent-zero",
    "name": "Agent Zero",
    "universe": "avengers",
    "src": "/assets/web/avatars/web-av-11-agent-zero.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-vq2dg8",
    "name": "Mickey Mouse",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-wh-vq2dg8.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-gpolge",
    "name": "Stitch Disney",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-wh-gpolge.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-dgr7xm",
    "name": "Elsa Frozen",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-wh-dgr7xm.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-0jojkw",
    "name": "Baymax",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-wh-0jojkw.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-w8d8xx",
    "name": "Simba Lion King",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-wh-w8d8xx.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-gp8637",
    "name": "Toy Story",
    "universe": "disney",
    "src": "/assets/web/avatars/web-av-wh-gp8637.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-856k82",
    "name": "Gojo Satoru",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-wh-856k82.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-6oog7q",
    "name": "Demon Slayer",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-wh-6oog7q.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-yx3kok",
    "name": "One Piece Luffy",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-wh-yx3kok.jpg",
    "fallbackBg": "#13161E"
  },
  {
    "id": "web-av-wh-7229yy",
    "name": "Attack On Titan",
    "universe": "anime",
    "src": "/assets/web/avatars/web-av-wh-7229yy.jpg",
    "fallbackBg": "#13161E"
  }
];
