import './Header.css';

export default function Header({ title, subtitle }) {
  return (
    <header className="header">
      <div>
        <h1 className="header-title">{title}</h1>
        {subtitle && <p className="header-subtitle">{subtitle}</p>}
      </div>
      <div className="header-actions">
        <span className="header-badge">Bénin</span>
      </div>
    </header>
  );
}
