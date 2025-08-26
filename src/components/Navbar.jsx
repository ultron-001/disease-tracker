import { Link } from 'react-router-dom'
import { FaVirus } from 'react-icons/fa'

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="brand">
        <div className="logo" />
        <h1>Communicable Disease Tracker (MVP)</h1>
      </div>
      <Link to="/" className="brand" aria-label="home">
        <FaVirus />
      </Link>
    </header>
  )
}
