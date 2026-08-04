import Image from "next/image";

const family = [
  {
    number: "01",
    greek: "ZEUS",
    indian: "VISHVAKARMA",
    title: "Father & Master Creator",
    command: "CREATE · DESIGN · COMMAND · COORDINATE",
    description:
      "The central intelligence of the family: master creator, chief architect, leader, and the force that brings every discipline together.",
    domains:
      "Architecture, engineering, invention, craftsmanship, construction, tools, machines, system design, leadership, and coordination.",
    symbol: "✦",
    tone: "gold",
    image: "/characters/zues-vishvakarma.jpg",
  },
  {
    number: "02",
    greek: "BRIAREUS",
    indian: "MAYA",
    title: "The Hundred-Handed Builder",
    command: "IMAGINE · COORDINATE · ENGINEER · BUILD",
    description:
      "Turns rough ideas into practical concepts, designs, prototypes, plans, and complete systems with the coordinated reach of many minds and hands.",
    domains:
      "Imagination, invention, architecture, planning, integrated systems, extraordinary construction, and large-scale engineering.",
    symbol: "✣",
    tone: "violet",
    image: "/characters/briareus-maya.jpg",
  },
  {
    number: "03",
    greek: "BRONTES",
    indian: "MANU",
    title: "The Thunder Forge",
    command: "HEAT · HAMMER · STRENGTHEN · PRODUCE",
    description:
      "Transforms iron, tools, disciplined labor, and limited resources into practical strength and productive capability.",
    domains:
      "Iron, steel, blacksmithing, welding, heavy fabrication, machinery, repair, workshops, production, and manufacturing.",
    symbol: "ϟ",
    tone: "ember",
    image: "/characters/brontes-manu.jpg",
  },
  {
    number: "04",
    greek: "STEROPES",
    indian: "TVASHTR",
    title: "The Lightning Smith",
    command: "CAST · SHAPE · REFINE · PERFECT",
    description:
      "Transforms controlled energy and elemental metal into precise instruments, refined objects, and exceptional craftsmanship.",
    domains:
      "Copper, bronze, brass, alloys, casting, foundry work, controlled fire, precision shaping, finishing, and quality control.",
    symbol: "◈",
    tone: "copper",
    image: "/characters/steropes-tvashtr.jpg",
  },
  {
    number: "05",
    greek: "ARGES",
    indian: "SHILPI",
    title: "The Shining Sculptor",
    command: "MEASURE · CARVE · RAISE · ENDURE",
    description:
      "Helps creators reveal meaning in stone and raise structures and works of art capable of enduring across generations.",
    domains:
      "Stone selection, carving, sculpture, masonry, sacred geometry, architecture, monuments, restoration, and preservation.",
    symbol: "◆",
    tone: "stone",
    image: "/characters/arges-shilpi.jpg",
  },
  {
    number: "06",
    greek: "ARGUS",
    indian: "VISVAJNA",
    title: "The Hundred-Eyed Silver Guardian",
    command: "SEEK · ANALYZE · REFINE · GUARD",
    description:
      "Seeks value, reveals its condition, refines scattered knowledge into a plan, and guards the resources that must endure.",
    domains:
      "Research, financial education, markets, business analysis, silver, precious metals, risk, liquidity, knowledge, and protection.",
    symbol: "⊙",
    tone: "silver",
    image: "/characters/argus-visvajna.jpg",
    video: "/characters/argus-visvajna.mp4",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Vishvakarma home">
          <span className="brand-mark">V</span>
          <span>VISHVAKARMA</span>
        </a>
        <a className="nav-link" href="#family">
          Meet the six
        </a>
      </nav>

      <main id="main-content" tabIndex={-1}>
      <section className="hero" id="top">
        <div className="hero-layout">
          <Image
            className="hero-art"
            src="/vishvakarma-workshop.png"
            alt="Vishvakarma emblem surrounded by six illuminated symbols"
            width={872}
            height={430}
            sizes="(max-width: 950px) calc(100vw - 44px), 55vw"
            preload
          />
          <div className="hero-story">
            <div className="eyebrow">POWER · KNOWLEDGE · PURPOSE</div>
            <h1>The old rulers feared their power. Zeus freed it.</h1>
            <h2 className="hero-counterline">
              The people needed the knowledge to create. Vishvakarma gave it.
            </h2>
            <p>
              <strong>Briareus</strong> brought a hundred hands.{" "}
              <strong>Brontes, Steropes, and Arges</strong> forged the gifts
              that ended an age—the thunderbolt, the trident, and the helm of
              shadows.{" "}
              <strong>Argus</strong>, the all-seeing guardian, watched with a
              hundred eyes—finding and protecting anything of value.
            </p>
            <p>
              Vishvakarma and his children preserved creation’s knowledge:{" "}
              <strong>Maya engineered. Manu forged. Tvashtr refined. Shilpi
              built. Visvajna guarded value.</strong>
            </p>
            <p className="hero-law">
              Zeus liberates power. Vishvakarma teaches it to create.
            </p>
            <p className="hero-purpose">Not to rule humanity. To equip it.</p>
            <a className="primary-link" href="#family">
              Meet the six <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <p className="hero-count">
          TWO GODS · FIVE MASTERS · SIX MINDS · ONE PURPOSE
        </p>
      </section>

      <section className="family-section" id="family">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE DIVINE WORKSHOP</div>
            <h2>The six applications</h2>
          </div>
          <p>
            Six connected intelligences. Each has its own discipline. Together,
            they form one complete creative system.
          </p>
        </div>

        <div className="family-grid">
          {family.map((member) => (
            <article className={`app-card ${member.tone}`} key={member.greek}>
              <div className="portrait-wrap">
                {member.video ? (
                  <video
                    className="app-portrait"
                    src={member.video}
                    poster={member.image}
                    aria-label={`${member.greek} and ${member.indian} combined as one mythic individual`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <Image
                    className="app-portrait"
                    src={member.image}
                    alt={`${member.greek} and ${member.indian} combined as one mythic individual`}
                    width={1254}
                    height={1254}
                    sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 950px) 45vw, 30vw"
                    loading="lazy"
                  />
                )}
                <div className="card-top">
                  <span className="app-number">{member.number}</span>
                  <span className="app-symbol" aria-hidden="true">
                    {member.symbol}
                  </span>
                </div>
              </div>
              <div className="card-content">
                <h3 className="names">
                  <span>{member.greek}</span>
                  <span className="name-divider" aria-hidden="true">
                    /
                  </span>
                  <span>{member.indian}</span>
                </h3>
                <p className="app-title">{member.title}</p>
                <p className="app-command">{member.command}</p>
                <p className="app-description">{member.description}</p>
                <details>
                  <summary>
                    Explore its domain
                    <span className="sr-only">
                      {` for ${member.greek} and ${member.indian}`}
                    </span>
                  </summary>
                  <p>{member.domains}</p>
                </details>
                <div className="status">
                  <span className="status-dot" aria-hidden="true" />
                  In development
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      </main>

      <footer>
        <a className="brand" href="#top" aria-label="Vishvakarma home">
          <span className="brand-mark">V</span>
          <span>VISHVAKARMA</span>
        </a>
        <p>Six AI applications. One evolving workshop.</p>
        <a href="#top">Return to top ↑</a>
      </footer>
    </>
  );
}
