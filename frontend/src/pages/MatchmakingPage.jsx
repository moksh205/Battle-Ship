import { Link } from 'react-router-dom'

function MatchmakingPage() {
  return (
    <main className="page-grid">
      <section className="page-card">
        <div className="section-heading">
          <p className="pixel-tag">Signal Queue</p>
          <h1>Searching for a live 1v1 challenger.</h1>
        </div>

        <div className="queue-layout">
          <div className="queue-radar">
            <span className="queue-radar__pulse" />
            <span className="queue-radar__ring queue-radar__ring--one" />
            <span className="queue-radar__ring queue-radar__ring--two" />
          </div>

          <div className="queue-feed">
            <div className="queue-feed__item">
              <span>Status</span>
              <strong>Searching for available students</strong>
            </div>
            <div className="queue-feed__item">
              <span>Match type</span>
              <strong>Ranked 1v1</strong>
            </div>
            <div className="queue-feed__item">
              <span>Challenge pool</span>
              <strong>MCQ + Coding</strong>
            </div>
            <Link to="/placement" className="pixel-button pixel-button--primary">
              Open Ship Placement
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default MatchmakingPage
