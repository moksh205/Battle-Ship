import PixelBoard from '../components/PixelBoard'
import PixelBoardLegend from '../components/PixelBoardLegend'
import { enemyWatersBoard, playerFleetBoard } from '../data/boards'
import { battleStatus } from '../data/siteContent'

function PreviewPage() {
  return (
    <main className="page-grid">
      <section className="page-card">
        <div className="section-heading">
          <p className="pixel-tag">Board Preview</p>
          <h1>Responsive tactical board with ship shapes and battle effects.</h1>
        </div>

        <div className="battle-grid">
          <aside className="info-stack">
            {battleStatus.map((item) => (
              <div key={item.label} className="status-tile">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}

            <div className="status-panel">
              <h3>Board notes</h3>
              <p>Ships use shaped pixel hulls. Hits glow. Misses create water splash markers.</p>
            </div>
          </aside>

          <div className="boards-stack">
            <PixelBoard title="Your Fleet Grid" hint="Place ships before the duel begins" grid={playerFleetBoard} />
            <PixelBoard title="Enemy Waters" hint="Fogged board with hit and miss feedback" grid={enemyWatersBoard} />
          </div>
        </div>

        <PixelBoardLegend />
      </section>
    </main>
  )
}

export default PreviewPage
