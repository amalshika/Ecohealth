import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar glass-panel">
      <div className="navbar-brand">EpiWild</div>
      <div className="navbar-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/diseases">Diseases</NavLink>
        <NavLink to="/control">Control</NavLink>
        <NavLink to="/visualization">Visualization</NavLink>
        <NavLink to="/login">Login</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
