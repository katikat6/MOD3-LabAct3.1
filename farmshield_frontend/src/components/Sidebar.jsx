import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="brand">FarmShield AI</h2>
      <nav className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/farms">My Farms</Link>
      </nav>
    </div>
  );
}