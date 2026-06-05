import { Link } from 'react-router-dom'

function LoginPage() {
  return (
    <main className="page-grid">
      <section className="page-card auth-page">
        <div className="section-heading">
          <p className="pixel-tag">Student Access</p>
          <h1>Enter the arena with your student ID.</h1>
        </div>

        <div className="auth-layout">
          <div className="auth-panel">
            <label className="field-block" htmlFor="studentId">
              <span>Student ID</span>
              <input id="studentId" type="text" placeholder="STU-2026-014" />
            </label>

            <label className="field-block" htmlFor="department">
              <span>Department</span>
              <input id="department" type="text" placeholder="CSE / IT / ECE" />
            </label>

            <div className="auth-actions">
              <button type="button" className="pixel-button pixel-button--primary">
                Login
              </button>
              <Link to="/matchmaking" className="pixel-button pixel-button--ghost">
                Skip to Queue View
              </Link>
            </div>
          </div>

          <div className="auth-info">
            <div className="auth-info__card">
              <h3>Player badge</h3>
              <p>Student ID login is the only entry gate before matchmaking begins.</p>
            </div>
            <div className="auth-info__card">
              <h3>Public rules</h3>
              <p>Students can read the rules before login and again after entering the system.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
