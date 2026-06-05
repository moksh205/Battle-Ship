import { Link } from 'react-router-dom'
import PixelBoard from '../components/PixelBoard'
import { playerFleetBoard } from '../data/boards'

function PlacementPage() {
  return (
    <main className="page-grid">
      <section className="page-card">
        <div className="section-heading">
          <p className="pixel-tag">Fleet Deployment</p>
          <h1>Place ships before the coding duel starts.</h1>
        </div>

        <div className="battle-grid">
          <div className="boards-stack">
            <PixelBoard title="Placement Grid" hint="Drag or tap ships into place" grid={playerFleetBoard} />
          </div>

          <aside className="info-stack">
            <div className="status-panel">
              <h3>Fleet setup</h3>
              <p>Use standard ship positions now, then later we can make placement interactive.</p>
            </div>
            <div className="status-panel">
              <h3>Ready state</h3>
              <p>When both players confirm placement, the game moves into the challenge battle phase.</p>
            </div>
            <Link to="/battle" className="pixel-button pixel-button--primary">
              Continue to Battle
            </Link>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default PlacementPage
