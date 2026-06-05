import { Outlet } from 'react-router-dom'
import './App.css'
import GameLayout from './components/GameLayout'

function App() {
  return (
    <GameLayout>
      <Outlet />
    </GameLayout>
  )
}

export default App
