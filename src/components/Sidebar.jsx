import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { to: '/dashboard', label: 'Vue d\'ensemble', icon: '📊' },
  { to: '/offres', label: 'Offres', icon: '📦' },
  { to: '/demandes', label: 'Demandes', icon: '🛒' },
  { to: '/parametres', label: 'Paramètres', icon: '⚙️' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo">Moov Famille</span>
        <span className="sidebar-sub">Dashboard Bénin</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            end={to === '/dashboard'}
          >
            <span className="sidebar-link-icon">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <a
          href="https://matrix-moovfamille.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-external"
        >
          Voir le site public →
        </a>
      </div>
    </aside>
  );
}
