import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import BattlePage from './pages/BattlePage'
import HomePage from './pages/HomePage'
import LeaderboardPage from './pages/LeaderboardPage'
import LoginPage from './pages/LoginPage'
import MatchmakingPage from './pages/MatchmakingPage'
import PlacementPage from './pages/PlacementPage'
import PreviewPage from './pages/PreviewPage'
import RulesPage from './pages/RulesPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="rules" element={<RulesPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="matchmaking" element={<MatchmakingPage />} />
          <Route path="placement" element={<PlacementPage />} />
          <Route path="preview" element={<PreviewPage />} />
          <Route path="battle" element={<BattlePage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
