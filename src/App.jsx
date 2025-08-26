import { NavLink, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import DiseaseDirectory from './pages/DiseaseDirectory.jsx'
import ReportCase from './pages/ReportCase.jsx'
import Settings from './pages/Settings.jsx'
import Navbar from './components/Navbar.jsx'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="layout">
        <aside className="sidebar">
          <nav>
            <NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>Dashboard</NavLink>
            <NavLink to="/directory" className={({isActive}) => isActive ? 'active' : ''}>Disease Directory</NavLink>
            <NavLink to="/report" className={({isActive}) => isActive ? 'active' : ''}>Report Case</NavLink>
            <NavLink to="/settings" className={({isActive}) => isActive ? 'active' : ''}>Settings</NavLink>
          </nav>
        </aside>

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/directory" element={<DiseaseDirectory />} />
            <Route path="/report" element={<ReportCase />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
