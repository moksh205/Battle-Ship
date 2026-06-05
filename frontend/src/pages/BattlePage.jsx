import PixelBoard from '../components/PixelBoard'
import { enemyWatersBoard, playerFleetBoard } from '../data/boards'
import { codingQuestions } from '../questions/codingQuestions'
import { mcqQuestions } from '../questions/mcqQuestions'

function BattlePage() {
  const mcq = mcqQuestions[0]
  const coding = codingQuestions[0]

  return (
    <main className="page-grid">
      <section className="page-card battle-screen">
        <div className="battle-screen__top">
          <div className="battle-banner">
            <p className="pixel-tag">Live Battle Feed</p>
            <h1>Challenge decides the next bomb.</h1>
          </div>

          <div className="timer-hud">
            <div className="timer-hud__item timer-hud__item--warning">
              <span>MCQ Timer</span>
              <strong>{mcq.timer}</strong>
            </div>
            <div className="timer-hud__item timer-hud__item--danger">
              <span>Coding Timer</span>
              <strong>{coding.timer}</strong>
            </div>
          </div>
        </div>

        <div className="battle-grid">
          <div className="boards-stack">
            <PixelBoard title="Fleet Grid" hint="Your ship layout" grid={playerFleetBoard} />
            <PixelBoard title="Strike Grid" hint="Choose a tile after solving" grid={enemyWatersBoard} />
          </div>

          <aside className="challenge-console">
            <article className="challenge-tile">
              <div className="challenge-tile__header">
                <span>MCQ Round</span>
                <strong>{mcq.timer}</strong>
              </div>
              <h3>{mcq.title}</h3>
              <p>{mcq.prompt}</p>
              <div className="choice-grid">
                {mcq.choices.map((choice) => (
                  <button key={choice} type="button" className="choice-button">
                    {choice}
                  </button>
                ))}
              </div>
            </article>

            <article className="challenge-tile">
              <div className="challenge-tile__header">
                <span>Coding Round</span>
                <strong>{coding.timer}</strong>
              </div>
              <h3>{coding.title}</h3>
              <p>{coding.prompt}</p>
              <div className="language-pills">
                {coding.languages.map((language) => (
                  <span key={language} className="language-pill">
                    {language}
                  </span>
                ))}
              </div>
              <div className="code-window">
                <span className="code-window__line" />
                <span className="code-window__line code-window__line--short" />
                <span className="code-window__line" />
                <span className="code-window__line code-window__line--mid" />
              </div>
            </article>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default BattlePage
