import { useEffect, useRef, useState, type ReactNode } from 'react'
import './App.css'

type Media = {
  src: string
  caption: string
  type?: 'image' | 'video'
  poster?: string
}

type Project = {
  title: string
  description: string
  delivered?: string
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

const BRANDING: Project[] = [
  {
    title: 'All Fours Arena',
    description:
      'This is an online multiplayer game for the popular All Fours card game played in Trinidad and Tobago.',
    delivered:
      'The curved logo typography used with the playing cards to the top of the logo design highlights the name and arena aspect of the virtual online game space. The bright yellow and red is used to represent the big energy the game is traditionally known to promote against a dark blue backdrop for high contrast.',
    media: [
      { src: '/assets/branding/all-fours-arena/primary-logo.png', caption: 'Primary logo' },
      { src: '/assets/branding/all-fours-arena/app-screen.png', caption: 'App' },
      { src: '/assets/branding/all-fours-arena/wordmark.png', caption: 'wordmark' },
    ],
    colors: ['#f2b604', '#0e1a2b', '#c62727'],
  },
  {
    title: 'WebWorks Technology Solutions',
    description:
      'WebWorks is a technology and creative services agency that provides IT infrastructure, app development, systems support and creative design solutions.',
    delivered:
      'Created a logo and brand identity that promotes the business as an innovative, modern and easy to engage web and app solutions company. The blue color is used to portray their reliable technical abilities, while the yellow and green communicate their easy to approach and willingness to help and grow the business of their clients.',
    media: [
      { src: '/assets/branding/webworks/primary-logo.png', caption: 'Primary logo' },
      { src: '/assets/branding/webworks/secondary-logo.png', caption: 'Secondary logo' },
      { src: '/assets/branding/webworks/icon.png', caption: 'Icon' },
      { src: '/assets/branding/webworks/wordmark.png', caption: 'wordmark' },
    ],
    colors: ['#ffc415', '#4374b9', '#26a64a'],
  },
  {
    title: 'BarginBuddy',
    description:
      'BarginBuddy is a smart grocery shopping app for Trinidad and Tobago. It is designed to help shoppers find and share deals they discover while shopping. Shoppers using the webapp can create shopping lists and find the best deals from information shared on the platform by others like themselves. BarginBuddy intends to help everyone compare options, plan trips, and stretch their grocery budget further.',
    delivered:
      'Designed a logo and developed a brand identity that would encourage shoppers to share and use information with others. The design visually promotes a sense of transparency and encourages the building of a community that helps each other find the best grocery prices available.',
    media: [
      { src: '/assets/branding/barginbuddy/primary-logo.png', caption: 'Primary logo' },
      { src: '/assets/branding/barginbuddy/secondary-logo.png', caption: 'Secondary logo' },
      { src: '/assets/branding/barginbuddy/icon.png', caption: 'Icon' },
      { src: '/assets/branding/barginbuddy/wordmark.png', caption: 'wordmark' },
    ],
    colors: ['#f9a41c', '#4a5224', '#d3cfc8'],
  },
  {
    title: 'DK Haven',
    description:
      'DK Haven Ltd. is a premier destination for hair and spa services, offering expert styling, treatments, and personal care solutions. With specialties in diverse hair care, rejuvenating spa treatments, and personalized beauty experiences, they provide a serene haven for self-care and relaxation.',
    delivered:
      'Designed and developed a cohesive logo and brand identity for DK Haven Ltd., reflecting a modern, sophisticated, and timeless aesthetic. Crafted visual elements to ensure a sleek and professional representation across all platforms. Collaborated to align the brand with their core values and services.',
    media: [
      { src: '/assets/branding/dk-haven/logo.jpg', caption: 'Logo' },
      { src: '/assets/branding/dk-haven/small-logo.jpeg', caption: 'Logo' },
      { src: '/assets/branding/dk-haven/card-front.png', caption: 'Card — Front' },
      { src: '/assets/branding/dk-haven/card-back.png', caption: 'Card — Back' },
      { src: '/assets/branding/dk-haven/card-inside.jpeg', caption: 'Card — Inside' },
      { src: '/assets/branding/dk-haven/card-inside1.jpeg', caption: 'Card — Inside' },
      { src: '/assets/branding/dk-haven/hairpackaging-front.jpeg', caption: 'Packaging — Front' },
      { src: '/assets/branding/dk-haven/hairpackaging-back.jpeg', caption: 'Packaging — Back' },
      { src: '/assets/branding/dk-haven/hairpackaging-inside.jpeg', caption: 'Packaging — Inside' },
      { src: '/assets/branding/dk-haven/top-hairpackaging-front.jpeg', caption: 'Packaging — Front' },
      { src: '/assets/branding/dk-haven/promotion-bag.png', caption: 'Promotional merchandise' },
      { src: '/assets/branding/dk-haven/promotion- hairdryer.png', caption: 'Promotional merchandise' },
      { src: '/assets/branding/dk-haven/promotion-handtowel.png', caption: 'Promotional merchandise' },
    ],
    colors: ['#379d9d', '#222222', '#000000', '#ffffff'],
  },
  {
    title: 'The Bakery Affair',
    description:
      'This bakery specializes in crafting delicious gluten-free bread and cakes, catering to health-conscious individuals. With a focus on quality ingredients and dietary inclusivity, they offer wholesome, flavorful baked goods and desserts that everyone can enjoy.',
    delivered:
      'Developed the logo and brand identity for The Bakery Affair, a gluten-free bakery, capturing their focus on health-conscious, inclusive baking. Designed packaging stickers and a product catalog to enhance their visual appeal and streamline customer engagement.',
    media: [
      { src: '/assets/branding/bakery-affair/logo.jpeg', caption: 'Logo' },
      { src: '/assets/branding/bakery-affair/Packaging-label.png', caption: 'Packaging label' },
      { src: '/assets/branding/bakery-affair/Packaging-label1.png', caption: 'Packaging label' },
      { src: '/assets/branding/bakery-affair/Packaging-label-bg.jpg', caption: 'Packaging label' },
      { src: '/assets/branding/bakery-affair/business-cardfront.jpeg', caption: 'Business card — Front' },
      { src: '/assets/branding/bakery-affair/business-cardback.jpeg', caption: 'Business card — Back' },
      { src: '/assets/branding/bakery-affair/catalog.png', caption: 'Product catalog' },
      { src: '/assets/branding/bakery-affair/social media post.jpeg', caption: 'Social media post' },
      { src: '/assets/branding/bakery-affair/social media post1.jpeg', caption: 'Social media post' },
    ],
    colors: ['#d69447', '#a79e86', '#000000', '#ffffff'],
  },
]

const PRINT_DIGITAL: Project[] = [
  {
    title: 'Johnnie Walker',
    description:
      "Johnnie Walker, a globally recognized Scotch whisky brand, is synonymous with quality and sophistication. While working with A.S. Brydens, I designed promotional materials, including table tents and displays, to support the brand's marketing efforts. These designs were carefully crafted to align with Diageo's strict advertising standards, ensuring compliance and consistency in brand messaging before being distributed to the market.",
    highlights: ['3D Promotional Display Unit', 'Printed Promotional Materials', 'Client: A.S. Brydens'],
    media: [
      { src: '/assets/branding/johnnie-walker/logo-johnnie walker.jpg', caption: 'Brand' },
      { src: '/assets/branding/johnnie-walker/display-1.jpeg', caption: '3D Promotional Display Unit' },
      { src: '/assets/branding/johnnie-walker/display-2.jpeg', caption: '3D Promotional Display Unit' },
      { src: '/assets/branding/johnnie-walker/display-3.jpeg', caption: '3D Promotional Display Unit' },
      { src: '/assets/branding/johnnie-walker/display-4.jpeg', caption: '3D Promotional Display Unit' },
      { src: '/assets/branding/johnnie-walker/Printed Promotional Material.jpeg', caption: 'Printed Promotional Materials' },
      { src: '/assets/branding/johnnie-walker/Printed Promotional Material1.jpeg', caption: 'Printed Promotional Materials' },
      { src: '/assets/branding/johnnie-walker/Printed Promotional Material2.jpeg', caption: 'Printed Promotional Materials' },
      { src: '/assets/branding/johnnie-walker/table-tent-1.png', caption: 'Table tent' },
      { src: '/assets/branding/johnnie-walker/table-tent-2.png', caption: 'Table tent' },
      { src: '/assets/branding/johnnie-walker/table-tent-3.png', caption: 'Table tent' },
    ],
  },
  {
    title: 'Red Bull',
    description:
      'Red Bull, a leading brand of energy drinks, was one of the brands I supported by creating promotional materials for both printed and digital display menus designed for events.',
    highlights: ['Digital Screen Display Cocktail Menu', 'Printed Cocktail Menu'],
    media: [
      { src: '/assets/branding/red-bull/digital-menu.png', caption: 'Digital screen display cocktail menu' },
      { src: '/assets/branding/red-bull/printed-menu.png', caption: 'Printed cocktail menu' },
    ],
  },
  {
    title: 'Hennessy',
    description:
      'Hennessy, a renowned cognac brand, was among the brands I supported by creating promotional materials, including printed and digital display menus, promoted with other brands for event marketing efforts.',
    highlights: [
      'Backlit poster design — Baileys & Hennessy at Soka in Moka',
      'Digital screen display menu — Hennessy with Red Bull at Club Foreign Bar',
    ],
    media: [
      { src: '/assets/branding/hennessy/logo-hennessy.jpeg', caption: 'Brand' },
      { src: '/assets/branding/hennessy/backlit-poster.jpeg', caption: 'Backlit poster design' },
      { src: '/assets/branding/hennessy/backlit-poster1.png', caption: 'Backlit poster design' },
      { src: '/assets/branding/hennessy/digital screen display.jpeg', caption: 'Digital screen display menu' },
    ],
  },
  {
    title: 'A.S. Brydens Premium Beverage Catalogue',
    description:
      'This collection features a yearly catalogue I designed for A.S. Brydens premium beverage department. The catalogue highlights their selection of high-end beverages, blending elegant design with clear organization to appeal to their upscale clientele.',
    media: [
      { src: '/assets/print/brydens-catalogue/catalogue-1.png', caption: 'Catalogue spread' },
      { src: '/assets/print/brydens-catalogue/catalogue-2.png', caption: 'Catalogue spread' },
      { src: '/assets/print/brydens-catalogue/catalogue-3.png', caption: 'Catalogue spread' },
      { src: '/assets/print/brydens-catalogue/catalogue-4.png', caption: 'Catalogue spread' },
    ],
  },
]

const SOCIAL: Project[] = [
  {
    title: 'DK Haven Ltd.',
    description:
      'Collaborated with DK Haven hair salon and spa to create engaging social media advertisements for Facebook and Instagram. Designed promotional materials for training workshops, staff vacancies, and special events, ensuring a consistent and professional brand presence. Delivered visually appealing campaigns that resonated with their target audience.',
    media: [
      { src: '/assets/social/social/icon DK.png', caption: 'Profile' },
      { src: '/assets/social/social/ad-1.jpeg', caption: 'Facebook / Instagram ad' },
      { src: '/assets/social/social/ad-2.jpeg', caption: 'Facebook / Instagram ad' },
      { src: '/assets/social/social/ad-3.jpeg', caption: 'Facebook / Instagram ad' },
      { src: '/assets/social/social/ad-4.jpeg', caption: 'Facebook / Instagram ad' },
      { src: '/assets/social/social/ad-5.jpeg', caption: 'Facebook / Instagram ad' },
    ],
  },
]

const THREE_D: Project[] = [
  {
    title: 'Blender 3D Models and Animations',
    description:
      '3D models and short animations created in Blender. Each clip below can be played directly in the browser.',
    media: [
      { src: '/assets/3d/3d/sword.JPG', caption: 'Sword' },
      { src: '/assets/3d/3d/treasure-chests.JPG', caption: 'Treasure chests' },
      { src: '/assets/3d/sword-animation.mp4', caption: 'Sword animation', type: 'video' },
      { src: '/assets/3d/warrior-sword-animation.mp4', caption: 'Warrior walking to sword animation', type: 'video' },
      { src: '/assets/3d/treasure-chest-animation.mp4', caption: 'Treasure chest animation', type: 'video' },
    ],
  },
  {
    title: '3D & 2D Animation',
    description:
      'This animated character and short film, developed during a project-based course, was created using Autodesk Maya and Adobe After Effects. Designed for children aged 4 to 6, it promotes daily teeth-brushing habits through engaging visuals. Two animations were developed for this project: one in 2D and the other in 3D. Both feature the same character, with the 3D version being a shorter adaptation.',
    media: [
      { src: '/assets/3d/3d/2d-animation.JPG', caption: '2D animation' },
      { src: '/assets/3d/3d/3d-character.JPG', caption: '3D character' },
      { src: '/assets/3d/3d/3d-character-color.JPG', caption: '3D character with color' },
      { src: '/assets/3d/2d-animation.mp4', caption: '2D animation', type: 'video' },
      { src: '/assets/3d/3d-animation.mp4', caption: '3D animation', type: 'video' },
    ],
  },
]

const ART: Project[] = [
  {
    title: 'Fine Art',
    description:
      'My passion for painting and creating art marks the beginning of my journey into digital art and design. Art remains a significant influence on my work, inspiring creativity and exploration.',
    highlights: ['Realism art', 'Abstract art'],
    media: [
      { src: '/assets/art/fine art/sweet-crab.JPG', caption: 'Sweet Crab' },
      { src: '/assets/art/fine art/fracture.jpg', caption: 'Fracture' },
      { src: '/assets/art/fine art/celestial-prism.JPG', caption: 'Celestial Prism' },
      { src: '/assets/art/fine art/snow-cone.png', caption: 'Snow Cone' },
      { src: '/assets/art/fine art/Batteaux Bay.JPG', caption: 'Batteaux Bay' },
    ],
  },
  {
    title: 'Micro Photography',
    description:
      'Exploring the intricate details of the natural world through micro photography has been a rewarding creative pursuit. Many of the featured photographs capture insects and plants from my close surroundings, highlighting the beauty often overlooked in everyday life.',
    media: [
      { src: '/assets/art/fine art/micro-1 (1).jpeg', caption: 'Micro photography' },
      { src: '/assets/art/fine art/micro-2.jpeg', caption: 'Micro photography' },
      { src: '/assets/art/fine art/micro-3.jpeg', caption: 'Micro photography' },
      { src: '/assets/art/fine art/micro-4.jpg', caption: 'Micro photography' },
    ],
  },
]

function MediaItem({ item }: { item: Media }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="media-item">
      <div className={`media-frame${failed ? ' missing' : ''}`}>
        {failed ? (
          <span className="missing-hint">{item.src}</span>
        ) : item.type === 'video' ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            preload="metadata"
            onError={() => setFailed(true)}
          />
        ) : (
          <img src={item.src} alt={item.caption} loading="lazy" onError={() => setFailed(true)} />
        )}
      </div>
      <figcaption className="cap">{item.caption}</figcaption>
    </figure>
  )
}

function MediaStrip({ media }: { media?: Media[] }) {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) =>
    track.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  return (
    <div className="media-strip">
      <button className="car-btn left" onClick={() => scroll(-1)} aria-label="Scroll left">
        ‹
      </button>
      <div className="media-track" ref={track}>
        {media?.map((m) => (
          <MediaItem key={m.src} item={m} />
        ))}
      </div>
      <button className="car-btn right" onClick={() => scroll(1)} aria-label="Scroll right">
        ›
      </button>
    </div>
  )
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
  return (
    <article className="project">
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      {p.delivered && (
        <p className="delivered">
          <strong>Delivered</strong> — {p.delivered}
        </p>
      )}
      {p.colors && p.colors.length > 0 && (
        <div className="palette">
          <strong className="palette-label">Brand palette</strong>
          <div className="palette-bars">
            {p.colors.map((c) => (
              <div key={c} className="swatch-block" style={{ backgroundColor: c }} title={c} />
            ))}
          </div>
        </div>
      )}
      {p.highlights && p.highlights.length > 0 && (
        <ul className="highlight-list">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      {p.media && p.media.length > 0 && <MediaStrip media={p.media} />}
    </article>
  )
}

function App() {
  const [active, setActive] = useState('branding')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.site-nav')) setMenuOpen(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [menuOpen])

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
    <>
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
              <h3>About Me</h3>
              <p>
                My name is Trister Hosang, and I am a graphic designer with a passion for art. I
                specialize in creating impactful print, branding, and digital marketing materials. My
                work combines creativity and strategic thinking to deliver designs that meet each
                project's unique goals.
              </p>
              <p>
                As I continue to grow in my craft, I am expanding into new areas like 3D design and
                augmented reality, while also refining my web design skills to broaden my scope of
                expertise.
              </p>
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
              <p>
                Phone / WhatsApp: <a href="tel:+18687686003">(868) 768 - 6003</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>2026 — Trister Hosang</p>
          <p>
            <a href="mailto:trister.henry@gmail.com">trister.henry@gmail.com</a> ·{' '}
            <a href="tel:+18687686003">(868) 768 - 6003</a>
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
