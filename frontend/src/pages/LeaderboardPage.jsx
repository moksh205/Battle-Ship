import { leaderboard } from '../data/siteContent'

function LeaderboardPage() {
  return (
    <main className="page-grid">
      <section className="page-card">
        <div className="section-heading">
          <p className="pixel-tag">Ranking Table</p>
          <h1>Students climb the board after every battle.</h1>
        </div>

        <div className="leaderboard-grid">
          {leaderboard.map((player, index) => (
            <article key={player.name} className="leaderboard-tile">
              <span className="leaderboard-tile__rank">#{index + 1}</span>
              <div className="leaderboard-tile__identity">
                <h3>{player.name}</h3>
                <p>{player.streak} streak</p>
              </div>
              <div className="leaderboard-tile__stats">
                <strong>{player.rating}</strong>
                <span>{player.wins} wins</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default LeaderboardPage
