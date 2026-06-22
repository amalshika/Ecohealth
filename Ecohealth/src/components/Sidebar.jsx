import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-title">Navigator</div>
      <nav className="sidebar-menu">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/diseases">Disease Selection</NavLink>
        <NavLink to="/control">Control Panel</NavLink>
        <NavLink to="/visualization">Visualization</NavLink>
        <NavLink to="/scenarios">Scenarios</NavLink>
        <NavLink to="/results">Results</NavLink>
        <NavLink to="/history">History</NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
