import '../styles/Sidebar.css';

export default function Sidebar({ buildings, activeBuilding, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">MENU</div>
        <div className="sidebar-subtitle">~ Pelican Resume ~</div>
      </div>

      <nav className="sidebar-nav">
        {buildings.map((b) => (
          <button
            key={b.id}
            className={`sidebar-item ${activeBuilding === b.id ? 'active' : ''}`}
            onClick={() => onSelect(b.id)}
          >
            <span className="sidebar-icon">{b.icon}</span>
            <span className="sidebar-label">{b.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-coin">
          <span className="coin">🪙</span> 8+ yrs XP
        </div>
      </div>
    </aside>
  );
}
