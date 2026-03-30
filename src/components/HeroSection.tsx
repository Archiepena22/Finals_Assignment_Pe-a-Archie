export default function HeroSection() {
  return (
    <section className="hero">
      <div>
        <h2>Building thoughtful interfaces for modern users.</h2>
        <p>
          I focus on clean structure, meaningful interactions, and reusable
          components that scale across projects.
        </p>
        <div className="hero-actions">
          <button className="primary-btn">View Projects</button>
          <button className="ghost-btn">Download CV</button>
        </div>
      </div>
      <div className="hero-card">
        <p className="card-label">Currently learning</p>
        <h3>React + TypeScript</h3>
        <p>
          Exploring routing, forms, and component design while shipping small
          products every week.
        </p>
        <div className="chip-row">
          <span className="chip">Vite</span>
          <span className="chip">Router</span>
          <span className="chip">Hooks</span>
        </div>
      </div>
    </section>
  )
}
