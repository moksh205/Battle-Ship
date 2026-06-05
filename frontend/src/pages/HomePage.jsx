import { Link } from 'react-router-dom'
import { flowCards, heroStats, quickLinks } from '../data/siteContent'

function HomePage() {
  return (
    <main className="page-grid home-page">
      <section className="hero-card">
        <div className="hero-card__copy">
          <p className="pixel-tag">Boot Sequence Ready</p>
          <h1>Win the challenge. Earn the strike. Sink the fleet.</h1>
          <p className="hero-card__text">
            A pixel-style student competition game where every bomb must be earned through
            coding skill or fast MCQ answers.
          </p>

          <div className="hero-card__actions">
            <Link to="/preview" className="pixel-button pixel-button--primary">
              Open Match Preview
            </Link>
            <Link to="/battle" className="pixel-button pixel-button--ghost">
              Enter Battle Screen
            </Link>
          </div>

          <div className="quick-links">
            {quickLinks.map((link) => (
              <Link key={link.to} to={link.to} className="quick-links__item">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <aside className="hero-card__radar">
          <div className="radar-core">
            <span className="radar-core__sweep" />
            <span className="radar-core__dot radar-core__dot--a" />
            <span className="radar-core__dot radar-core__dot--b" />
            <span className="radar-core__dot radar-core__dot--c" />
          </div>

          <div className="hero-stats">
            {heroStats.map((stat) => (
              <div key={stat.label} className="hero-stats__item">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="page-card">
        <div className="section-heading">
          <p className="pixel-tag">Flow Map</p>
          <h2>Core match journey</h2>
        </div>

        <div className="flow-grid">
          {flowCards.map((card) => (
            <article key={card.id} className="flow-tile">
              <span className="flow-tile__id">{card.id}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default HomePage
