import './App.css'

const NAV = [
  { label: `About`, href: `#about` },
  { label: `Skills`, href: `#skills` },
  { label: `Branding`, href: `#branding` },
  { label: `Print / Digital`, href: `#print` },
  { label: `Social`, href: `#social` },
  { label: `3D`, href: `#threed` },
  { label: `Art`, href: `#art` },
  { label: `Contact`, href: `#contact` },
]

const EDUCATION = [
  { year: `2025`, title: `Principles of UX/UI Design`, place: `Coursera online course` },
  { year: `2013 - 2016`, title: `Pearson BTEC Level 5 HND Diploma in Graphic Design`, place: `` },
]

const EXPERIENCE = [
  { year: `2019 - Present`, title: `Freelance Graphic Designer`, place: `` },
  { year: `2017 - 2018`, title: `A.S. Bryden &amp; Sons (Trinidad) Ltd.`, place: `` },
]

const PERSONAL_SKILLS = [
  `Creative and problem-solving`,
  `Team player`,
  `Attention to details`,
  `Love Learning`,
]

const SOFTWARE = [
  `Adobe Illustrator`,
  `Adobe Photoshop`,
  `Adobe InDesign`,
  `Adobe After Effects`,
  `Ink Scape`,
  `Blender`,
  `Figma`,
]

const BRANDING = [
  {
    title: `All Fours Arena`,
    description: `This is an online multiplayer game for the popular All Fours card game played in Trinidad and Tobago.`,
    delivered: `The curved logo typography used with the playing cards to the top of the logo design highlights the name and arena aspect of the virtual online game space. The bright yellow and red is used to represent the big energy the game is traditionally known to promote against a dark blue backdrop for high contrast.`,
    colors: [`#0e1a2b`, `#c62727`, `#f2b604`],
  },
  {
    title: `WebWorks Technology Solutions`,
    description: `WebWorks is a technology and creative services agency that provides IT infrastructure, app development, systems support and creative design solutions.`,
    delivered: `Created a logo and brand identity that promotes the business as an innovative, modern and easy to engage web and app solutions company. The blue color is used to portray their reliable technical abilities. While the yellow and green communicate their easy to approach and willingness to help and grow the business of their clients.`,
    colors: [`#4374b9`, `#26a64a`, `#ffc415`],
  },
  {
    title: `BarginBuddy`,
    description: `BarginBuddy is a smart grocery shopping app for Trinidad and Tobago. It is designed to help shoppers find and share deals they discover while shopping. Shoppers using the webapp can create shopping list and find the best deals from information shared on the platform by others like themselves. BarginBuddy intends to help everyone compare options, plan trips, and stretch their grocery budget further.`,
    delivered: `Designed a logo and developed a brand identity that would encourage shoppers to share and use information with others. The design visually promotes a sense of transparency and encourages the building of a community that helps each other find the best grocery prices available.`,
    colors: [`#4a5224`, `#d3cfc8`, `#f9a41c`],
  },
  {
    title: `DK Haven`,
    description: `DK Haven Ltd. is a premier destination for hair and spa services, offering expert styling, treatments, and personal care solutions. With specialties in diverse hair care, rejuvenating spa treatments, and personalized beauty experiences, they provide a serene haven for self-care and relaxation.`,
    delivered: `Designed and developed a cohesive logo and brand identity for DK Haven Ltd., reflecting a modern, sophisticated, and timeless aesthetic. Crafted visual elements to ensure a sleek and professional representation across all platforms. Collaborated to align the brand with their core values and services.`,
    colors: [`#FFFFFF`, `#000000`, `#222222`, `#379D9D`],
  },
  {
    title: `The Bakery Affair`,
    description: `This bakery specializes in crafting delicious gluten-free bread and cakes, catering to health-conscious individuals. With a focus on quality ingredients and dietary inclusivity, they offer wholesome, flavorful baked goods and deserts that everyone can enjoy.`,
    delivered: `Developed the logo and brand identity for The Bakery Affair, a gluten-free bakery, capturing their focus on health-conscious, inclusive baking. Designed packaging stickers and a product catalog to enhance their visual appeal and streamline customer engagement.`,
    colors: [`#FFFFFF`, `#000000`, `#A79E86`, `#D69447`],
  },
]

const PRINT_DIGITAL = [
  {
    title: `Johnnie Walker`,
    description: `Johnnie Walker, a globally recognized Scotch whisky brand, is synonymous with quality and sophistication. While working with A.S. Brydens, I designed promotional materials, including table tents and displays, to support the brand's marketing efforts. These designs were carefully crafted to align with Diageo's strict advertising standards, ensuring compliance and consistency in brand messaging before being distributed to the market.`,
    highlights: [`3D Promotional Display Unit`, `Printed Promotional Materials`, `Client: A.S. Brydens`],
  },
  {
    title: `Red Bull`,
    description: `Red Bull, a leading brand of energy drinks, was one of the brands I supported by creating promotional materials for both printed and digital display menus designed for events.`,
    highlights: [`Digital Screen Display Cocktail Menu`, `Printed Cocktail Menu`],
  },
  {
    title: `Hennessy`,
    description: `Hennessy, a renowned cognac brand, was among the brands I supported by creating promotional materials, including printed and digital display menus, promoted with other brands for event marketing efforts.`,
    highlights: [`Backlit Poster Design (Baileys &amp; Hennessy at Soka in Moka)`, `Digital Screen Display Menu (Hennessy with Red Bull at Club Foreign Bar)`],
  },
  {
    title: `A.S. Brydens Premium Beverage Catalogue`,
    description: `This collection features a yearly catalogue I designed for A.S. Brydens premium beverage department. The catalogue highlights their selection of high-end beverages, blending elegant design with clear organization to appeal to their upscale clientele.`,
    highlights: [],
  },
]

const SOCIAL = [
  {
    title: `DK Haven Ltd.`,
    description: `Collaborated with DK Haven hair salon and spa to create engaging social media advertisements for Facebook and Instagram. Designed promotional materials for training workshops, staff vacancies, and special events, ensuring a consistent and professional brand presence.`,
    highlights: [`Facebook and Instagram campaigns`, `Training workshops`, `Staff vacancies`, `Special events`],
  },
]

const THREE_D = [
  {
    title: `Blender 3D Models and Animations`,
    description: `These are some short 3D animations created in Blender.`,
    highlights: [`Sword animation`, `Warrior walking to sword animation`, `Treasure chest animation`],
  },
  {
    title: `3D &amp; 2D Animation`,
    description: `This animated character and short film, developed during a project-based course, was created using Autodesk Maya and Adobe After Effects. Designed for children aged 4 to 6, it promotes daily teeth-brushing habits through engaging visuals.`,
    highlights: [`2D animation`, `3D animation`, `2D character`, `3D character`, `3D character with color`],
  },
]

const ART = [
  {
    title: `Fine Art`,
    description: `My passion for painting and creating art marks the beginning of my journey into digital art and design. Art remains a significant influence on my work, inspiring creativity and exploration.`,
    highlights: [`Sweet Crab - Realism Art`, `Fracture Celestial Prism Snow Cone Jook - Abstract Art`],
  },
  {
    title: `Micro Photography`,
    description: `Exploring the intricate details of the natural world through micro photography has been a rewarding creative pursuit. Many of the featured photographs capture insects and plants from my close surroundings, highlighting the beauty often overlooked in everyday life.`,
    highlights: [],
  },
]

function App() {
  return (
    <>
      <header className='site-header'>
        <div className='container header-inner'>
          <a className='site-logo' href='#top'>Trister Hosang</a>
          <nav className='site-nav' aria-label='Primary'>
            <ul>
              {NAV.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className='hero' id='top'>
          <p className='eyebrow'>Graphic Design Portfolio 2026</p>
          <h1>Trister Hosang</h1>
          <p className='lead'>Graphic Designer</p>
          <p>This portfolio contains some of my work and assignments.</p>
        </section>

        <section id='about'>
          <div className='container'>
            <h2>About Me</h2>
            <p className='section-intro'>
              My name is Trister Hosang, and I am a graphic designer with a passion for art. I specialize in creating impactful print, branding, and digital marketing materials. My work combines creativity and strategic thinking to deliver designs that meet each project's unique goals.
            </p>
            <p className='section-intro'>
              As I continue to grow in my craft, I am expanding into new areas like 3D design and augmented reality, while also refining my web design skills to broaden my scope of expertise.
            </p>
          </div>
        </section>

        <section id='skills'>
          <div className='container'>
            <h2>Skills &amp; Background</h2>
            <div className='skills-grid'>
              <div className='skill-group'>
                <h3>Education</h3>
                <ul>
                  {EDUCATION.map((item) => (
                    <li key={item.title}>
                      <strong>{item.year}</strong>
                      <br />
                      {item.title}
                      {item.place ? ` - ${item.place}` : ``}
                    </li>
                  ))}
                </ul>
              </div>
              <div className='skill-group'>
                <h3>Experience</h3>
                <ul>
                  {EXPERIENCE.map((item) => (
                    <li key={item.title}>
                      <strong>{item.year}</strong>
                      <br />
                      {item.title}
                      {item.place ? ` - ${item.place}` : ``}
                    </li>
                  ))}
                </ul>
              </div>
              <div className='skill-group'>
                <h3>Personal Skills</h3>
                <ul>
                  {PERSONAL_SKILLS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className='skill-group'>
                <h3>Software Skills</h3>
                <ul>
                  {SOFTWARE.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id='branding'>
          <div className='container'>
            <h2>Logo &amp; Brand Identity</h2>
            <div className='project-grid'>
              {BRANDING.map((project) => (
                <article className='project-card' key={project.title}>
                  <div
                    className='project-thumb'
                    style={{ backgroundColor: project.colors[0] }}
                    aria-hidden='true'
                  />
                  <h3>{project.title}</h3>
                  <p className='project-desc'>{project.description}</p>
                  <p className='project-delivered'>
                    <strong>Delivered:</strong> {project.delivered}
                  </p>
                  <div className='swatch-list' aria-label='Brand colours'>
                    {project.colors.map((c) => (
                      <span
                        key={c}
                        className='swatch'
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id='print'>
          <div className='container'>
            <h2>Digital / Print Advertisements</h2>
            <div className='project-grid'>
              {PRINT_DIGITAL.map((project) => (
                <article className='project-card' key={project.title}>
                  <h3>{project.title}</h3>
                  <p className='project-desc'>{project.description}</p>
                  {project.highlights.length > 0 && (
                    <ul className='highlight-list'>
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id='social'>
          <div className='container'>
            <h2>Social Media Advertisements</h2>
            <div className='project-grid'>
              {SOCIAL.map((project) => (
                <article className='project-card' key={project.title}>
                  <h3>{project.title}</h3>
                  <p className='project-desc'>{project.description}</p>
                  {project.highlights.length > 0 && (
                    <ul className='highlight-list'>
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id='threed'>
          <div className='container'>
            <h2>3D Models &amp; Animations</h2>
            <div className='project-grid'>
              {THREE_D.map((project) => (
                <article className='project-card' key={project.title}>
                  <h3>{project.title}</h3>
                  <p className='project-desc'>{project.description}</p>
                  {project.highlights.length > 0 && (
                    <ul className='highlight-list'>
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id='art'>
          <div className='container'>
            <h2>Fine Art &amp; Photography</h2>
            <div className='project-grid'>
              {ART.map((project) => (
                <article className='project-card' key={project.title}>
                  <h3>{project.title}</h3>
                  <p className='project-desc'>{project.description}</p>
                  {project.highlights.length > 0 && (
                    <ul className='highlight-list'>
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id='contact'>
          <div className='container contact-section'>
            <h2>Contact</h2>
            <p className='section-intro'>
              Email: <a href='mailto:trister.henry@gmail.com'>trister.henry@gmail.com</a>
              <br />
              Phone / WhatsApp: <a href='tel:+18687686003'>(868) 768 - 6003</a>
            </p>
          </div>
        </section>
      </main>

      <footer className='site-footer'>
        <div className='container'>
          <p>2026 Trister Hosang</p>
          <p>
            <a href='mailto:trister.henry@gmail.com'>trister.henry@gmail.com</a> &nbsp;|&nbsp;
            <a href='tel:+18687686003'>(868) 768 - 6003</a>
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
