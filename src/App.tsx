import { HashRouter, Route, Routes } from 'react-router-dom'
import Intro from './pages/Intro'
import Learn from './pages/Learn'
import './App.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/lernen" element={<Learn />} />
      </Routes>
    </HashRouter>
  )
}

export default App
