import { gameRules } from '../data/siteContent'

function RulesPage() {
  return (
    <main className="page-grid">
      <section className="page-card">
        <div className="section-heading">
          <p className="pixel-tag">Arena Rules</p>
          <h1>Rules every player can read before login and during the match.</h1>
        </div>

        <div className="rules-grid">
          {gameRules.map((rule, index) => (
            <article key={rule} className="rule-tile">
              <span className="rule-tile__index">{String(index + 1).padStart(2, '0')}</span>
              <p>{rule}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default RulesPage
