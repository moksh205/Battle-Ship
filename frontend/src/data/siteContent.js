export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Rules', to: '/rules' },
  { label: 'Login', to: '/login' },
  { label: 'Queue', to: '/matchmaking' },
  { label: 'Placement', to: '/placement' },
  { label: 'Preview', to: '/preview' },
  { label: 'Battle', to: '/battle' },
  { label: 'Leaderboard', to: '/leaderboard' },
]

export const heroStats = [
  { label: 'Mode', value: 'Live 1v1' },
  { label: 'Login', value: 'Student ID' },
  { label: 'MCQ Timer', value: '60s' },
  { label: 'Code Timer', value: '120s' },
]

export const gameRules = [
  'Every player enters the arena using a student ID login.',
  'Players are matched into a live 1v1 battle.',
  'Ship placement happens before the first challenge turn begins.',
  'Each turn shows either an MCQ or a coding challenge.',
  'Solving the challenge unlocks one bomb attack on the enemy grid.',
  'Failing the challenge or running out of time passes the turn.',
  'Leaderboard and ratings refresh after the winner is declared.',
]

export const flowCards = [
  { id: '01', title: 'Login', text: 'Student enters the game with their student ID.' },
  { id: '02', title: 'Queue', text: 'The matchmaking system finds a live opponent.' },
  { id: '03', title: 'Fleet', text: 'Ships are deployed on a responsive 10x10 board.' },
  { id: '04', title: 'Challenge', text: 'MCQ or coding challenge decides the next attacker.' },
  { id: '05', title: 'Bomb', text: 'Winner of the challenge fires one bomb on the enemy grid.' },
  { id: '06', title: 'Victory', text: 'Last fleet standing wins rating and leaderboard points.' },
]

export const battleStatus = [
  { label: 'Players', value: 'Student_104 vs Student_219' },
  { label: 'Turn', value: 'Student_104' },
  { label: 'Phase', value: 'Challenge Duel' },
  { label: 'Board', value: '10 x 10 Tactical Grid' },
]

export const leaderboard = [
  { name: 'Aarav', rating: 1625, streak: 'W4', wins: 18 },
  { name: 'Diya', rating: 1590, streak: 'W2', wins: 16 },
  { name: 'Kabir', rating: 1542, streak: 'W3', wins: 15 },
  { name: 'Meera', rating: 1510, streak: 'W1', wins: 14 },
]

export const quickLinks = [
  { label: 'Read Match Rules', to: '/rules' },
  { label: 'Open Login Screen', to: '/login' },
  { label: 'Open Board Preview', to: '/preview' },
  { label: 'Watch Battle Screen', to: '/battle' },
]
