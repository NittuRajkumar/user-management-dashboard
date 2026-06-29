import '../styles/Header.css';
import { FiUsers } from 'react-icons/fi';

function Header() {
  return (
    <header className="app-header">
      <div className="header-brand">
        <FiUsers size={22} />
        <div>
          <span className="brand-label">User Dashboard</span>
          <small>Operational user management suite</small>
        </div>
      </div>
      <nav className="header-nav">
        <a href="#" onClick={(e) => e.preventDefault()}>Overview</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Users</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Settings</a>
      </nav>
    </header>
  );
}

export default Header;
