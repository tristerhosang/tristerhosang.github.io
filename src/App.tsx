import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import './App.css'

type Layer = {
  src: string
  x: number
  y?: number
  b?: number
  w: number
  z?: number
  lbcap?: string
  mx?: number
  my?: number
  mw?: number
}

type Tile = {
  img?: string
  video?: string
  yt?: string
  bg?: string
  bgImg?: string
  layers?: Layer[]
  flex?: number
  fit?: 'cover' | 'contain'
  aspect?: number
  cap?: string
  lbcap?: string
  subcap?: string
  palette?: boolean
  stack?: Tile[]
  dir?: 'column' | 'row'
  mx?: number
  my?: number
  mar?: number
}

type Row = {
  type: 'row'
  tiles: Tile[]
  caption?: string
  title?: string
  height?: number
  note?: string
}

type Media =
  | { type?: 'image' | 'video' | 'yt'; src: string; caption?: string; bg?: string; poster?: string }
  | Row

type Project = {
  title: string
  description: string
  delivered?: string
  headImage?: string
  headImageW?: number
  headImageTop?: number
  noHeadGallery?: boolean
  highlights?: string[]
  colors?: string[]
  media?: Media[]
}

const NAV = [
  { label: 'Logo / Branding', id: 'branding' },
  { label: 'Digital / Print ADS', id: 'print' },
  { label: 'Social Media ADS', id: 'social' },
  { label: '3D Models / Animation', id: 'threed' },
  { label: 'Fine art / Photography', id: 'art' },
]

const EDUCATION = [
  { year: '2025', title: 'Principles of UX/UI Design — Coursera online course' },
  { year: '2013 - 2016', title: 'Pearson BTEC Level 5 HND Diploma in Graphic Design' },
]

const EXPERIENCE = [
  { year: '2019 - Present', title: 'Freelance Graphic Designer' },
  { year: '2017 - 2018', title: 'A.S. Bryden & Sons (Trinidad) Ltd.' },
]

const PERSONAL_SKILLS = [
  'Creative and problem-solving',
  'Team player',
  'Attention to details',
  'Love Learning',
]

const SOFTWARE = [
  'Adobe Illustrator',
  'Adobe Photoshop',
  'Adobe InDesign',
  'Adobe After Effects',
  'Ink Scape',
  'Blender',
  'Figma',
]

const DKB = '/assets/branding/dk-haven'
const JW = '/assets/branding/johnnie-walker'
const BAK = '/assets/branding/bakery-affair'
const GRAY = '#8a8d94'

const BRANDING: Project[] = [
  {
    title: 'All Fours Arena',
    description:
      'This is an online multiplayer game for the popular All Fours card game played in Trinidad and Tobago.',
    delivered:
      'The curved logo typography used with the playing cards to the top of the logo design highlights the name and arena aspect of the virtual online game space. The bright yellow and red is used to represent the big energy the game is traditionally known to promote against a dark blue backdrop for high contrast.',
    media: [
      {
        type: 'row',
        height: 430,
        tiles: [
          { img: '/assets/branding/all-fours-arena/primary-logo.png', bg: '#0e1a2b', lbcap: 'Primary logo' },
          { img: '/assets/branding/all-fours-arena/app-screen.png', bg: '#0e1a2b', lbcap: 'App UI Layout' },
          {
            flex: 1.3,
            stack: [
              { img: '/assets/branding/all-fours-arena/wordmark.png', bg: '#0e1a2b', lbcap: 'wordmark', flex: 1 },
              {
                flex: 1,
                dir: 'row',
                stack: [
                  { bg: '#f2b604', cap: '#f2b604' },
                  { bg: '#0e1a2b', cap: '#0e1a2b' },
                  { bg: '#c62727', cap: '#c62727' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'WebWorks Technology Solutions',
    description:
      'WebWorks is a technology and creative services agency that provides IT infrastructure, app development, systems support and creative design solutions.',
    delivered:
      'Created a logo and brand identity that promotes the business as an innovative, modern and easy to engage web and app solutions company. The blue color is used to portray their reliable technical abilities, while the yellow and green communicate their easy to approach and willingness to help and grow the business of their clients.',
    media: [
      {
        type: 'row',
        height: 420,
        tiles: [
          {
            stack: [
              { img: '/assets/branding/webworks/primary-logo.png', bg: '#ffc415', lbcap: 'Primary logo', flex: 1.2 },
              { img: '/assets/branding/webworks/wordmark.png', bg: '#ffffff', lbcap: 'wordmark', flex: 1 },
            ],
          },
          { img: '/assets/branding/webworks/secondary-logo.png', bg: '#ffc415', lbcap: 'Secondary logo' },
          {
            stack: [
              { img: '/assets/branding/webworks/icon.png', bg: '#ffffff', lbcap: 'Icon', flex: 1.2 },
              {
                flex: 1,
                dir: 'row',
                stack: [
                  { bg: '#ffc415', cap: '#ffc415' },
                  { bg: '#4374b9', cap: '#4374b9' },
                  { bg: '#26a64a', cap: '#26a64a' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'BarginBuddy',
    description:
      'BarginBuddy is a smart grocery shopping app for Trinidad and Tobago. It is designed to help shoppers find and share deals they discover while shopping. Shoppers using the webapp can create shopping lists and find the best deals from information shared on the platform by others like themselves. BarginBuddy intends to help everyone compare options, plan trips, and stretch their grocery budget further.',
    delivered:
      'Designed a logo and developed a brand identity that would encourage shoppers to share and use information with others. The design visually promotes a sense of transparency and encourages the building of a community that helps each other find the best grocery prices available.',
    media: [
      {
        type: 'row',
        height: 420,
        tiles: [
          {
            stack: [
              { img: '/assets/branding/barginbuddy/primary-logo.png', bg: '#f9a41c', lbcap: 'Primary logo', flex: 1.2 },
              { img: '/assets/branding/barginbuddy/wordmark.png', bg: '#d3cfc8', lbcap: 'wordmark', flex: 1 },
            ],
          },
          { img: '/assets/branding/barginbuddy/secondary-logo.png', bg: '#f9a41c', lbcap: 'Secondary logo' },
          {
            stack: [
              { img: '/assets/branding/barginbuddy/icon.png', bg: '#d3cfc8', lbcap: 'Icon', flex: 1.2 },
              {
                flex: 1,
                dir: 'row',
                stack: [
                  { bg: '#f9a41c', cap: '#f9a41c' },
                  { bg: '#4a5224', cap: '#4a5224' },
                  { bg: '#d3cfc8', cap: '#d3cfc8' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'DK Haven',
    description:
      'DK Haven Ltd. is a premier destination for hair and spa services, offering expert styling, treatments, and personal care solutions. With specialties in diverse hair care, rejuvenating spa treatments, and personalized beauty experiences, they provide a serene haven for self-care and relaxation.',
    delivered:
      'Designed and developed a cohesive logo and brand identity for DK Haven Ltd., reflecting a modern, sophisticated, and timeless aesthetic. Crafted visual elements to ensure a sleek and professional representation across all platforms. Collaborated to align the brand with their core values and services.',
    media: [
      {
        type: 'row',
        height: 400,
        tiles: [
          { img: `${DKB}/DKhaven-logo template -01.png`, bg: '#000000', lbcap: 'Primary Logo' },
          {
            img: `${DKB}/Businesscards.png`,
            fit: 'cover',
            lbcap: 'Business Card Front and Back Design',
          },
          {
            stack: [
              { bg: '#000000', cap: '#ffffff' },
              { bg: '#ffffff', cap: '#000000' },
              { bg: '#222222', cap: '#222222' },
              { bg: '#379d9d', cap: '#379d9d' },
            ],
          },
        ],
      },
      {
        type: 'row',
        height: 400,
        tiles: [
          {
            bgImg: `${DKB}/dk-haven-background.jpg`,
            layers: [
              {
                src: `${DKB}/GC-front.jpg`,
                x: 22,
                y: 10,
                w: 30,
                z: 1,
                lbcap: 'Gift Certificate Front Design',
              },
              {
                src: `${DKB}/GC-back.jpg`,
                x: 48,
                y: 34,
                w: 30,
                z: 2,
                lbcap: 'Gift Certificate Back Design',
              },
            ],
          },
        ],
      },
      {
        type: 'row',
        height: 0,
        tiles: [
          {
            img: `${DKB}/DKpromotion items.png`,
            fit: 'cover',
            aspect: 4 / 3,
            lbcap: 'Promotional Items',
          },
        ],
      },
    ],
  },
  {
    title: 'The Bakery Affair',
    description:
      'This bakery specializes in crafting delicious gluten-free bread and cakes, catering to health-conscious individuals. With a focus on quality ingredients and dietary inclusivity, they offer wholesome, flavorful baked goods and desserts that everyone can enjoy.',
    delivered:
      'Developed the logo and brand identity for The Bakery Affair, a gluten-free bakery, capturing their focus on health-conscious, inclusive baking. Designed packaging stickers and a product catalog to enhance their visual appeal and streamline customer engagement.',
    media: [
      {
        type: 'row',
        height: 320,
        tiles: [
          { flex: 1, img: `${BAK}/logo.jpeg`, bg: '#ffffff', lbcap: 'Primary Logo' },
          {
            flex: 2.2,
            img: `${BAK}/BAbus-card.png`,
            fit: 'cover',
            lbcap: 'Business Card Front and Back Design',
          },
        ],
      },
      {
        type: 'row',
        height: 300,
        tiles: [
          {
            img: `${BAK}/BAproduct pkg-cropped.png`,
            bg: '#ffffff',
            lbcap: 'Product Packaging Design',
          },
          {
            bg: '#d69447',
            layers: [
              {
                src: `${BAK}/catalog.png`,
                x: 9,
                y: 10,
                w: 82,
                z: 1,
                lbcap: 'Product Catalogue Layout Design',
              },
            ],
          },
        ],
      },
      {
        type: 'row',
        height: 400,
        tiles: [
          {
            img: `${BAK}/social media post.jpeg`,
            fit: 'cover',
            lbcap: 'Promotional Material',
          },
          { img: `${BAK}/sweet treat.png`, fit: 'cover', lbcap: 'Promotional Material' },
        ],
      },
    ],
    colors: ['#d69447', '#a79e86', '#000000', '#ffffff'],
  },
]

const PRINT_DIGITAL: Project[] = [
  {
    title: 'Johnnie Walker',
    description:
      "Johnnie Walker, a globally recognized Scotch whisky brand, is synonymous with quality and sophistication. While working with A.S. Brydens, I designed promotional materials, including table tents and displays, to support the brand's marketing efforts. These designs were carefully crafted to align with Diageo's strict advertising standards, ensuring compliance and consistency in brand messaging before being distributed to the market.",
    headImage: `${JW}/logo-johnnie walker-cropped.png`,
    headImageW: 150,
    noHeadGallery: true,
    media: [
      {
        type: 'row',
        height: 320,
        caption:
          '3D PROMOTIONAL DISPLAY UNIT - to promote the Johnny Walker\'s special bottle edition for Trinidad and Tobago.',
        tiles: [
          { img: `${JW}/display-1.jpeg`, fit: 'cover', lbcap: '3D Display Unit Front' },
          {
            img: `${JW}/display-2.jpeg`,
            fit: 'cover',
            lbcap: '3D Display Unit Right Side',
          },
          { img: `${JW}/display-3.jpeg`, fit: 'cover', lbcap: '3D Display Unit Left Side' },
          { img: `${JW}/display-4.jpeg`, fit: 'cover', lbcap: '3D Display Unit Back' },
        ],
      },
      {
        type: 'row',
        height: 280,
        tiles: [
          { img: `${JW}/table-tent-1.png`, bg: GRAY, lbcap: 'Table Tent' },
          { img: `${JW}/table-tent-2.png`, bg: GRAY, lbcap: 'Wobbler' },
          { img: `${JW}/table-tent-3.png`, bg: GRAY, lbcap: 'Wobbler' },
        ],
      },
      {
        type: 'row',
        height: 280,
        caption: 'PRINTED PROMOTIONAL MATERIALS',
        tiles: [
          {
            img: `${JW}/Printed Promotional Material.jpeg`,
            bg: GRAY,
            lbcap: 'Acrylic Table Tent Print',
          },
          {
            img: `${JW}/Printed Promotional Material1.jpeg`,
            bg: GRAY,
            lbcap: 'Promotional Material',
          },
          {
            img: `${JW}/Printed Promotional Material2.jpeg`,
            bg: GRAY,
            lbcap: 'Promotional Material',
          },
        ],
      },
    ],
  },
  {
    title: 'Red Bull',
    description:
      'Red Bull, a leading brand of energy drinks, was one of the brands I supported by creating promotional materials for both printed and digital display menus designed for events.',
    headImage: '/assets/branding/red-bull/redbull-cropped.png',
    noHeadGallery: true,
    media: [
      {
        type: 'row',
        height: 370,
        tiles: [
          {
            img: '/assets/branding/red-bull/printed-menu.png',
            flex: 0.85,
            bg: GRAY,
            subcap: 'Printed Cocktail Menu',
            lbcap: 'Printed Menu',
          },
          {
            img: '/assets/branding/red-bull/digital-menu.png',
            flex: 2.15,
            bg: GRAY,
            subcap: 'Digital Screen Display Cocktail Menu',
            lbcap: 'Digital Menu',
          },
        ],
      },
    ],
  },
  {
    title: 'Hennessy',
    description:
      'Hennessy, a renowned cognac brand, was among the brands I supported by creating promotional materials, including printed and digital display menus, promoted with other brands for event marketing efforts.',
    headImage: '/assets/branding/hennessy/logo-hennessy.jpeg',
    noHeadGallery: true,
    media: [
      {
        type: 'row',
        caption: 'BACKLIT POSTER DESIGN -  For A.S.Brydens at a Soka in Moka Event.',
        height: 320,
        tiles: [
          {
            bg: '#f0f0f0',
            mar: 0.72,
            layers: [
              {
                src: '/assets/branding/hennessy/backlit-poster.jpeg',
                x: 12,
                y: 6,
                w: 30,
                z: 1,
                lbcap: 'Backlit Poster Design',
                mx: 24,
                my: 4,
                mw: 52,
              },
              {
                src: '/assets/branding/hennessy/backlit-poster1.png',
                x: 58,
                y: 7,
                w: 28,
                z: 1,
                lbcap: 'Backlit Poster Display',
                mx: 24,
                my: 50,
                mw: 52,
              },
            ],
          },
        ],
      },
      {
        type: 'row',
        caption: 'DIGITAL SCREEN DISPLAY MENU -  Promoting Hennessy with  Red Bull for A.S.Brydens at Club Foreign Bar',
        height: 0,
        tiles: [
          {
            img: '/assets/branding/hennessy/digital screen display.jpeg',
            fit: 'cover',
            aspect: 1.5,
            lbcap: 'Digital Display Design',
          },
        ],
      },
    ],
  },
  {
    title: 'A.S. Brydens Premium Beverage Catalogue',
    description:
      'This collection features a yearly catalogue I designed for A.S. Brydens premium beverage department. The catalogue highlights their selection of high-end beverages, blending elegant design with clear organization to appeal to their upscale clientele.',
    headImage: '/assets/print/brydens-catalogue/brydens logo.JPG',
    noHeadGallery: true,
    media: [
      {
        type: 'row',
        height: 520,
        tiles: [
          {
            bg: '#d3d3d3',
            mx: 6,
            my: 10,
            layers: [
              {
                src: '/assets/print/brydens-catalogue/catalogue-1.png',
                x: 5,
                y: 8,
                w: 46,
                z: 1,
                lbcap: 'Catalogue Layout Design',
              },
              {
                src: '/assets/print/brydens-catalogue/catalogue-2.png',
                x: 29,
                y: 2,
                w: 55,
                z: 2,
                lbcap: 'Catalogue Layout Design',
              },
              {
                src: '/assets/print/brydens-catalogue/catalogue-3.png',
                x: 7,
                y: 37,
                w: 44,
                z: 3,
                lbcap: 'Catalogue Layout Design',
              },
              {
                src: '/assets/print/brydens-catalogue/catalogue-4.png',
                x: 32,
                y: 27,
                w: 54,
                z: 4,
                lbcap: 'Catalogue Layout Design',
              },
            ],
          },
        ],
      },
    ],
  },
]

const SOCIAL: Project[] = [
  {
    title: 'All Fours Arena',
    description:
      'For the ALL FOURS ARENA online platform game, short video advertisements, carousel and ads for Facebook and Instagram were created to encourage sign ups, gameplay and promote some of the game\'s features. One of the videos presented below highlights the game\'s responsive feature on different devices, and the other promotes the ability to invite friends to your game table for some competitive gameplay.',
    headImage: '/assets/branding/all-fours-arena/primary-logo-cropped.png',
    headImageW: 110,
    noHeadGallery: true,
    media: [
      {
        type: 'row',
        height: 0,
        tiles: [
          {
            video: '/assets/social/social/Anyscreen - promo1_1.mp4',
            bg: '#0e1a2b',
            aspect: 9 / 16,
            lbcap: 'All Fours Arena Promotion Video',
          },
          {
            video: '/assets/social/social/invite friends promo.mp4',
            bg: '#0e1a2b',
            aspect: 9 / 16,
            lbcap: 'All Fours Arena Promotion Video',
          },
          {
            img: '/assets/social/social/leaderboard.png',
            bg: '#0e1a2b',
            aspect: 9 / 16,
            lbcap: 'Social Media Post',
          },
        ],
      },
      {
        type: 'row',
        height: 280,
        caption: 'SOCIAL MEDIA CAROUSEL POST',
        tiles: [
          {
            img: '/assets/social/social/A4ACAROUSEL_Page 1.png',
            fit: 'cover',
            lbcap: 'All Fours Arena Carousel Design',
          },
          {
            img: '/assets/social/social/A4ACAROUSEL_Page 2.png',
            fit: 'cover',
            lbcap: 'All Fours Arena Carousel Design',
          },
          {
            img: '/assets/social/social/A4ACAROUSEL_Page 5.png',
            fit: 'cover',
            lbcap: 'All Fours Arena Carousel Design',
          },
          {
            img: '/assets/social/social/A4ACAROUSEL_Page 6.png',
            fit: 'cover',
            lbcap: 'All Fours Arena Carousel Design',
          },
        ],
      },
    ],
  },
  {
    title: 'DK Haven Ltd.',
    description:
      'Collaborated with DK Haven hair salon and spa to create engaging social media advertisements for Facebook and Instagram. Designed promotional materials for training workshops and special events, ensuring a consistent and professional brand presence. Delivered visually appealing campaigns that resonated with their target audience.',
    headImage: '/assets/branding/dk-haven/DKhaven-logo template -01-cropped.png',
    headImageW: 88,
    noHeadGallery: true,
    media: [
      {
        type: 'row',
        height: 340,
        tiles: [
          {
            img: '/assets/social/social/ad-5.jpeg',
            fit: 'cover',
            lbcap: 'Social Media Post',
          },
          {
            img: '/assets/social/social/ad-2.jpeg',
            fit: 'cover',
            lbcap: 'Social Media Post',
          },
          {
            img: '/assets/social/social/ad-3.jpeg',
            fit: 'cover',
            lbcap: 'Social Media Post',
          },
          {
            img: '/assets/social/social/ad-1.jpeg',
            fit: 'cover',
            lbcap: 'Social Media Post',
          },
        ],
      },
    ],
  },
]

const THREE_D: Project[] = [
  {
    title: 'Blender 3D Models and Animations',
    description:
      '3D models and short animations created in Blender. Each clip below can be played directly in the browser.',
    media: [
      {
        type: 'row',
        height: 300,
        tiles: [
          { img: '/assets/3d/3d/sword.JPG', fit: 'cover', lbcap: '3D Sword' },
          {
            video: '/assets/videos/3d warrior walking to sword.mp4',
            lbcap: '3D Warrior and Sword Video',
          },
          {
            img: '/assets/3d/3d/treasure-chests.JPG',
            fit: 'cover',
            lbcap: '3D Treasure Chest',
          },
          {
            video: '/assets/videos/treasure chest animation0001-0250.mkv',
            lbcap: '3D Treasure Chest Video',
          },
        ],
      },
    ],
  },
  {
    title: '3D & 2D Animation',
    description:
      'This animated character and short film, developed during a project-based course, was created using Autodesk Maya and Adobe After Effects. Designed for children aged 4 to 6, it promotes daily teeth-brushing habits through engaging visuals. Two animations were developed for this project: one in 2D and the other in 3D. Both feature the same character, with the 3D version being a shorter adaptation.',
    media: [
      {
        type: 'row',
        height: 300,
        tiles: [
          { img: '/assets/3d/3d/2d-character.JPG', fit: 'cover', lbcap: '2D Character' },
          {
            img: '/assets/3d/3d/upscale 3D Character.JPG',
            fit: 'cover',
            lbcap: '3D Character',
          },
          {
            img: '/assets/3d/3d/colored 3d character.JPG',
            fit: 'cover',
            lbcap: '3D Character with Color',
          },
        ],
      },
      {
        type: 'row',
        height: 0,
        tiles: [
          { yt: 'Yr694s0L1hs', aspect: 16 / 9 },
          { yt: 'ZxOCkL-HGNE', aspect: 16 / 9 },
        ],
      },
    ],
  },
]

const ART: Project[] = [
  {
    title: 'Fine Art',
    description:
      'My passion for painting and creating art marks the beginning of my journey into digital art and design. Art remains a significant influence on my work, inspiring creativity and exploration.',
    media: [
      {
        type: 'row',
        caption: 'Realism art',
        height: 400,
        tiles: [
          { img: '/assets/art/fine art/sweet-crab.JPG', fit: 'cover', lbcap: 'Sweet Crab' },
          {
            img: '/assets/art/fine art/Batteaux Bay.JPG',
            fit: 'cover',
            flex: 1.6,
            lbcap: 'Batteaux Bay',
          },
        ],
      },
      {
        type: 'row',
        caption: 'Abstract art',
        height: 400,
        tiles: [
          { img: '/assets/art/fine art/fracture.jpg', fit: 'cover', lbcap: 'Fracture' },
          {
            img: '/assets/art/fine art/celestial-prism.JPG',
            fit: 'cover',
            lbcap: 'Celestial Prism',
          },
          {
            img: '/assets/art/fine art/snow-cone jook.png',
            fit: 'cover',
            lbcap: 'Snow Cone Jook',
          },
        ],
      },
    ],
  },
  {
    title: 'Micro Photography',
    description:
      'Exploring the intricate details of the natural world through micro photography has been a rewarding creative pursuit. Many of the featured photographs capture insects and plants from my close surroundings, highlighting the beauty often overlooked in everyday life.',
    media: [
      {
        type: 'row',
        height: 300,
        tiles: [
          {
            img: '/assets/art/fine art/micro-1 (1).jpeg',
            fit: 'cover',
            lbcap: 'Red Cotton Bug',
          },
          {
            img: '/assets/art/fine art/micro-2.jpeg',
            fit: 'cover',
            lbcap: 'Oculate Dancer - Dragon Fly',
          },
        ],
      },
      {
        type: 'row',
        height: 300,
        tiles: [
          {
            img: '/assets/art/fine art/micro-3.jpeg',
            fit: 'cover',
            lbcap: 'Morning Dew',
          },
          {
            img: '/assets/art/fine art/micro-4.jpg',
            fit: 'cover',
            lbcap: 'Bordered Patch Butterfly',
          },
        ],
      },
    ],
  },
]

type Lightbox = { kind: 'img' | 'video' | 'yt'; src: string; caption?: string }
type LightboxState = { items: Lightbox[]; index: number }

const LightboxCtx = createContext<(item: Lightbox, gallery?: Lightbox[]) => void>(
  () => {},
)
const GalleryCtx = createContext<Lightbox[]>([])

/* ---------- YouTube single-play coordination ---------- */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ytPlayers: any[] = []
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ytApiPromise: Promise<any> | null = null

function ensureYtApi() {
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      const w = window as unknown as { YT?: unknown; onYouTubeIframeAPIReady?: () => void }
      if (w.YT) return resolve(w.YT)
      w.onYouTubeIframeAPIReady = () => resolve(w.YT)
      const s = document.createElement('script')
      s.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(s)
    })
  }
  return ytApiPromise
}

function pauseOtherMedia(keep?: { yt?: unknown; video?: HTMLVideoElement }) {
  ytPlayers.forEach((p) => {
    if (p === keep?.yt) return
    try {
      p.pauseVideo?.()
    } catch {
      /* player already destroyed */
    }
  })
  document.querySelectorAll('video').forEach((v) => {
    if (v !== keep?.video && !v.paused) v.pause()
  })
}

let ytUid = 0

function YtIframe({ id, title, autoplay }: { id: string; title: string; autoplay?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [uid] = useState(() => `yt-${++ytUid}`)
  useEffect(() => {
    let player: { pauseVideo?: () => void; destroy?: () => void } | null = null
    let cancelled = false
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ensureYtApi().then((YT: any) => {
      if (cancelled || !ref.current) return
      player = new YT.Player(uid, {
        videoId: id,
        playerVars: { origin: location.origin, autoplay: autoplay ? 1 : 0 },
        events: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onStateChange: (e: any) => {
            if (e.data === YT.PlayerState.PLAYING) pauseOtherMedia({ yt: player })
          },
        },
      })
      ytPlayers.push(player)
      ref.current!.querySelector('iframe')?.setAttribute('title', title)
    })
    return () => {
      cancelled = true
      if (player) {
        const i = ytPlayers.indexOf(player)
        if (i >= 0) ytPlayers.splice(i, 1)
        player.destroy?.()
      }
    }
  }, [id, uid, title, autoplay])
  return <div ref={ref} id={uid} className="yt-holder" />
}

if (import.meta.env.DEV) {
  ;(window as unknown as { __ytPlayers: unknown }).__ytPlayers = ytPlayers
}

function galleryOf(p: Project): Lightbox[] {
  const items: Lightbox[] = []
  if (p.headImage && !p.noHeadGallery)
    items.push({ kind: 'img', src: p.headImage, caption: p.title })
  const walk = (t: Tile) => {
    if (t.yt) items.push({ kind: 'yt', src: t.yt, caption: t.lbcap })
    else if (t.video) items.push({ kind: 'video', src: t.video, caption: t.lbcap })
    else if (t.img) items.push({ kind: 'img', src: t.img, caption: t.lbcap })
    t.layers?.forEach((l) => items.push({ kind: 'img', src: l.src, caption: l.lbcap }))
    t.stack?.forEach(walk)
  }
  for (const m of p.media ?? []) {
    if ('tiles' in m) m.tiles.forEach(walk)
    else
      items.push({
        kind: m.type === 'video' ? 'video' : m.type === 'yt' ? 'yt' : 'img',
        src: m.src,
        caption: m.caption,
      })
  }
  return items
}

function LightboxView({
  lb,
  onClose,
  onNav,
}: {
  lb: LightboxState | null
  onClose: () => void
  onNav: (dir: number) => void
}) {
  useEffect(() => {
    if (!lb) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onNav(-1)
      if (e.key === 'ArrowRight') onNav(1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lb, onClose, onNav])
  if (!lb) return null
  const it = lb.items[lb.index]
  const many = lb.items.length > 1
  return (
    <div className="lb" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lb-x" onClick={onClose} aria-label="Close">
        ×
      </button>
      {many && (
        <>
          <button
            className="lb-nav lb-prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation()
              onNav(-1)
            }}
          >
            ‹
          </button>
          <button
            className="lb-nav lb-next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation()
              onNav(1)
            }}
          >
            ›
          </button>
        </>
      )}
      <figure key={it.src} className="lb-fig" onClick={(e) => e.stopPropagation()}>
        {it.kind === 'video' ? (
          <video src={it.src} controls autoPlay className="lb-media" />
        ) : it.kind === 'yt' ? (
          <div className="lb-yt">
            <YtIframe id={it.src} title={it.caption ?? 'YouTube video'} autoplay />
          </div>
        ) : (
          <img src={it.src} alt="" className="lb-media" />
        )}
        {(it.caption || many) && (
          <figcaption className="lb-cap">
            {it.caption}
            {many && <span className="lb-count">{`${lb.index + 1} / ${lb.items.length}`}</span>}
          </figcaption>
        )}
      </figure>
    </div>
  )
}

function inkOn(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? '#20242e' : '#f4f6f9'
}

function MediaItem({ item }: { item: Exclude<Media, Row> }) {
  const [failed, setFailed] = useState(false)
  const [ratio, setRatio] = useState<number>()
  const open = useContext(LightboxCtx)
  const gallery = useContext(GalleryCtx)
  const canOpen = !failed && item.type !== 'yt'
  return (
    <figure className="media-item">
      <div
        className={`media-frame${failed ? ' missing' : ''}${canOpen ? ' clickable' : ''}`}
        style={{
          aspectRatio: item.type === 'yt' ? '16 / 9' : ratio ? `${ratio}` : '1',
          backgroundColor: item.bg,
        }}
        onClick={
          canOpen
            ? () =>
                open(
                  {
                    kind: item.type === 'video' ? 'video' : 'img',
                    src: item.src,
                    caption: item.caption,
                  },
                  gallery,
                )
            : undefined
        }
      >
        {failed ? (
          <span className="missing-hint">{item.src}</span>
        ) : item.type === 'video' ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            preload="metadata"
            onLoadedMetadata={(e) =>
              setRatio(e.currentTarget.videoWidth / e.currentTarget.videoHeight)
            }
            onError={() => setFailed(true)}
          />
        ) : item.type === 'yt' ? (
          <>
            <YtIframe id={item.src} title={item.caption ?? 'YouTube video'} />
            <button
              className="tile-expand"
              aria-label="Open in lightbox"
              onClick={(e) => {
                e.stopPropagation()
                open({ kind: 'yt', src: item.src, caption: item.caption }, gallery)
              }}
            >
              ⤢
            </button>
          </>
        ) : (
          <img
            src={item.src}
            alt={item.caption}
            loading="lazy"
            onLoad={(e) =>
              setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)
            }
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <figcaption className="cap">{item.caption}</figcaption>
    </figure>
  )
}

function TileBox({ t, paletteColors }: { t: Tile; paletteColors?: string[] }) {
  const [failed, setFailed] = useState(false)
  const style: CSSProperties = {
    flex: t.flex ?? 1,
    backgroundColor: t.bg,
    backgroundImage: t.bgImg ? `url("${t.bgImg}")` : undefined,
    aspectRatio: t.aspect ? `${t.aspect}` : undefined,
  }
  if (t.palette && paletteColors?.length) {
    return (
      <div className="tile swatch-tile" style={{ flex: t.flex ?? 1 }}>
        {paletteColors.map((c) => (
          <div key={c} className="swatch" style={{ backgroundColor: c, color: inkOn(c) }}>
            <span>{c}</span>
          </div>
        ))}
      </div>
    )
  }
  if (t.stack?.length) {
    return (
      <div
        className={`tile stack-tile${t.dir === 'row' ? ' row' : ''}`}
        style={{ flex: t.flex ?? 1 }}
      >
        {t.stack.map((s, i) => (
          <TileBox key={i} t={s} paletteColors={paletteColors} />
        ))}
      </div>
    )
  }
  const open = useContext(LightboxCtx)
  const gallery = useContext(GalleryCtx)
  const [ar, setAr] = useState<number>()
  const payload = t.video
    ? ({ kind: 'video', src: t.video, caption: t.lbcap } as Lightbox)
    : t.img
      ? ({ kind: 'img', src: t.img, caption: t.lbcap } as Lightbox)
      : null
  const mobileAr = t.mar ?? (t.yt ? '16 / 9' : ar ? `${ar}` : undefined)
  if (mobileAr) {
    ;(style as Record<string, string>)['--ar'] = `${mobileAr}`
    ;(style as Record<string, string>)['--mh'] = '0px'
  }
  if (t.mx) (style as Record<string, string>)['--mx'] = `${t.mx}%`
  if (t.my) (style as Record<string, string>)['--my'] = `${t.my}%`
  return (
    <div
      className={`tile${payload ? ' clickable' : ''}`}
      style={style}
      onClick={payload ? () => open(payload, gallery) : undefined}
    >
      {t.yt ? (
        <>
          <YtIframe id={t.yt} title="YouTube video" />
          <button
            className="tile-expand"
            aria-label="Open in lightbox"
            onClick={(e) => {
              e.stopPropagation()
              open({ kind: 'yt', src: t.yt!, caption: t.lbcap }, gallery)
            }}
          >
            ⤢
          </button>
        </>
      ) : t.video ? (
        failed ? (
          <span className="missing-hint">{t.video}</span>
        ) : (
          <video
            src={t.video}
            controls
            preload="metadata"
            onLoadedMetadata={(e) =>
              setAr(e.currentTarget.videoWidth / e.currentTarget.videoHeight)
            }
            onError={() => setFailed(true)}
          />
        )
      ) : t.img ? (
        failed ? (
          <span className="missing-hint">{t.img}</span>
        ) : (
          <img
            src={t.img}
            alt=""
            loading="lazy"
            className={t.fit === 'cover' ? 'cover' : 'tile-img'}
            onLoad={(e) =>
              setAr(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)
            }
            onError={() => setFailed(true)}
          />
        )
      ) : null}
      {t.layers?.map((l) => (
        <img
          key={l.src}
          src={l.src}
          alt=""
          loading="lazy"
          className="tile-layer clickable"
          onClick={(e) => {
            e.stopPropagation()
            open({ kind: 'img', src: l.src, caption: l.lbcap }, gallery)
          }}
          style={
            {
              '--x': `${l.x}%`,
              '--y': l.y !== undefined ? `${l.y}%` : 'auto',
              '--b': l.b !== undefined ? `${l.b}%` : 'auto',
              '--w': `${l.w}%`,
              '--lx': l.mx !== undefined ? `${l.mx}%` : undefined,
              '--ly': l.my !== undefined ? `${l.my}%` : undefined,
              '--lw': l.mw !== undefined ? `${l.mw}%` : undefined,
              zIndex: l.z ?? 1,
            } as CSSProperties
          }
        />
      ))}
      {t.cap && (
        <span
          className={`tile-cap${t.cap.startsWith('#') ? ' hex' : ''}`}
          style={
            t.cap.startsWith('#')
              ? { color: inkOn(t.bg ?? t.cap), textShadow: 'none' }
              : undefined
          }
        >
          {t.cap}
        </span>
      )}
    </div>
  )
}

function MediaRow({ row, paletteColors }: { row: Row; paletteColors?: string[] }) {
  return (
    <div className="media-row-wrap">
      {row.title && <p className="row-title">{row.title}</p>}
      <div
        className={`media-row${row.height === 0 ? ' auto' : ''}`}
        style={{ height: row.height ? `min(${row.height}px, 38vw)` : undefined }}
      >
        {row.tiles.map((t, i) =>
          t.subcap ? (
            <div className="tile-col" key={i} style={{ flex: t.flex ?? 1 }}>
              <TileBox t={{ ...t, flex: 1 }} paletteColors={paletteColors} />
              <span className="tile-sub">{t.subcap}</span>
            </div>
          ) : (
            <TileBox key={i} t={t} paletteColors={paletteColors} />
          ),
        )}
      </div>
      {row.caption && <p className="row-cap">{row.caption}</p>}
      {row.note && <p className="media-note">{row.note}</p>}
    </div>
  )
}

function SwatchItem({ color }: { color: string }) {
  return (
    <div className="swatch" style={{ backgroundColor: color, color: inkOn(color) }}>
      <span>{color}</span>
    </div>
  )
}

function MediaStrip({ media, colors }: { media?: Media[]; colors?: string[] }) {
  const blocks: ReactNode[] = []
  let column: ReactNode[] = []
  const flush = () => {
    if (column.length) {
      blocks.push(
        <div className="media-track" key={`m${blocks.length}`}>
          {column}
        </div>,
      )
      column = []
    }
  }
  const paletteInRow = media?.some(
    (m) => m.type === 'row' && m.tiles.some((t) => t.palette),
  )
  media?.forEach((m, i) => {
    if (m.type === 'row') {
      flush()
      blocks.push(<MediaRow key={`r${i}`} row={m} paletteColors={colors} />)
    } else {
      column.push(<MediaItem key={m.src} item={m} />)
    }
  })
  if (!paletteInRow) {
    colors?.forEach((c) => column.push(<SwatchItem key={c} color={c} />))
  }
  flush()
  return <div className="media-strip">{blocks}</div>
}

function Section({
  id,
  num,
  title,
  children,
}: {
  id: string
  num: number
  title: string
  children: ReactNode
}) {
  return (
    <section id={id}>
      <div className="container">
        <div className="section-header">
          <h2>{title}</h2>
          <span className="section-num">{num}</span>
        </div>
        {children}
      </div>
    </section>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const open = useContext(LightboxCtx)
  const gallery = galleryOf(p)
  return (
    <GalleryCtx.Provider value={gallery}>
      <article className="project">
        <div className="project-head">
          {p.headImage && (
            <div
              className="desc-img clickable"
              style={{
                width: p.headImageW ?? 170,
                marginTop: p.headImageTop,
              }}
              onClick={() =>
                open({ kind: 'img', src: p.headImage!, caption: p.title }, gallery)
              }
            >
            <img src={p.headImage} alt={`${p.title} logo`} />
          </div>
        )}
        <div className="project-copy">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          {p.delivered && (
            <p className="delivered">
              <strong>Delivered</strong> — {p.delivered}
            </p>
          )}
        </div>
      </div>
      {p.highlights && p.highlights.length > 0 && (
        <ul className="highlight-list">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      {((p.media && p.media.length > 0) || (p.colors && p.colors.length > 0)) && (
        <MediaStrip media={p.media} colors={p.colors} />
      )}
      </article>
    </GalleryCtx.Provider>
  )
}

function App() {
  const [active, setActive] = useState('branding')
  const [menuOpen, setMenuOpen] = useState(false)
  const [lb, setLb] = useState<LightboxState | null>(null)

  useEffect(() => {
    if (!menuOpen) return
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.site-nav')) setMenuOpen(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [menuOpen])

  useEffect(() => {
    const onPlay = (e: Event) => {
      const vid = e.target as HTMLVideoElement
      if (vid.tagName !== 'VIDEO') return
      pauseOtherMedia({ video: vid })
    }
    document.addEventListener('play', onPlay, true)
    return () => document.removeEventListener('play', onPlay, true)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <LightboxCtx.Provider
      value={(item, gallery) => {
        const items = gallery && gallery.length ? gallery : [item]
        const found = items.findIndex((i) => i.src === item.src && i.kind === item.kind)
        setLb({ items, index: found >= 0 ? found : 0 })
      }}
    >
      <LightboxView
        lb={lb}
        onClose={() => setLb(null)}
        onNav={(d) =>
          setLb((l) =>
            l
              ? { items: l.items, index: (l.index + d + l.items.length) % l.items.length }
              : l,
          )
        }
      />
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            Trister Hosang
          </a>
          <nav className="site-nav" aria-label="Primary">
            <button
              className={`menu-toggle${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
            <ul className={`nav-pills${menuOpen ? ' open' : ''}`}>
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    className={`pill${active === item.id ? ' active' : ''}`}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="container">
            <p className="eyebrow">Graphic Design Portfolio — 2026</p>
            <h1>Trister Hosang</h1>
            <p className="role">Graphic Designer</p>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <div className="panel">
              <div className="about-inner">
                <img
                  src="/assets/images/tristerprofilepic.png"
                  alt="Trister Hosang"
                  className="about-pic"
                />
                <div>
                  <h3>About Me</h3>
                  <p>
                    Hello my name is Trister Hosang, and I am a graphic designer with a passion for
                    art. I specialize in creating impactful print, branding, and digital marketing
                    materials. My work combines creativity and strategic thinking to deliver designs
                    that meet each{' '}
                    <span style={{ whiteSpace: 'nowrap' }}>project's unique goals</span>.
                  </p>
                  <p>
                    As I continue to grow in my craft, I am expanding into new areas like 3D design
                    and augmented reality, while also refining my web design skills to broaden my
                    scope of expertise.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="skills-grid">
                <div className="skill-group">
                  <h3>Education</h3>
                  <ul>
                    {EDUCATION.map((item) => (
                      <li key={item.title}>
                        <strong>{item.year}</strong>
                        <br />
                        {item.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="skill-group">
                  <h3>Experience</h3>
                  <ul>
                    {EXPERIENCE.map((item) => (
                      <li key={item.title}>
                        <strong>{item.year}</strong>
                        <br />
                        {item.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="skill-group">
                  <h3>Personal Skills</h3>
                  <ul>
                    {PERSONAL_SKILLS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="skill-group">
                  <h3>Software Skills</h3>
                  <ul>
                    {SOFTWARE.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section id="branding" num={1} title="Logo and Brand Identity">
          {BRANDING.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </Section>

        <Section id="print" num={2} title="Digital / Print Advertisements">
          {PRINT_DIGITAL.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </Section>

        <Section id="social" num={3} title="Social Media Advertisements">
          {SOCIAL.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </Section>

        <Section id="threed" num={4} title="3D Models and Animations">
          {THREE_D.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </Section>

        <Section id="art" num={5} title="Fine Art and Photography">
          {ART.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </Section>

        <section id="contact">
          <div className="container">
            <div className="panel">
              <h3>Contact Information</h3>
              <p>
                Email: <a href="mailto:trister.henry@gmail.com">trister.henry@gmail.com</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>2026 — Trister Hosang</p>
          <p>
            <a href="mailto:trister.henry@gmail.com">trister.henry@gmail.com</a>
          </p>
        </div>
      </footer>
    </LightboxCtx.Provider>
  )
}

export default App
