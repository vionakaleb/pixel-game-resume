import '../styles/WelcomeHeadline.css';

export default function WelcomeHeadline({ name, description, headline, onClose }) {
  return (
    <div className="welcome-overlay" onClick={onClose}>
      <div className="welcome-dialog" onClick={(e) => e.stopPropagation()}>
        <button className="welcome-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="welcome-portrait">
          <PlayerSprite size={96} />
        </div>

        <div className="welcome-content">
          <div className="welcome-eyebrow">~ A new farmer arrives ~</div>
          <h1 className="welcome-name">Hi, I'm {name}</h1>
          <p className="welcome-desc">{description}</p>
          <p className="welcome-headline">{headline}</p>

          <div className="welcome-hint">
            <span className="blink">▼</span> Click anywhere to explore the town
          </div>
        </div>
      </div>
    </div>
  );
}

function PlayerSprite({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
      {/* hair back */}
      <rect x="3" y="1" width="10" height="4" fill="#1a1a1a" />
      <rect x="2" y="2" width="1" height="5" fill="#1a1a1a" />
      <rect x="13" y="2" width="1" height="5" fill="#1a1a1a" />
      {/* face skin */}
      <rect x="4" y="3" width="8" height="5" fill="#f4c8a0" />
      {/* hair fringe */}
      <rect x="4" y="3" width="8" height="2" fill="#1a1a1a" />
      <rect x="5" y="4" width="2" height="1" fill="#1a1a1a" />
      <rect x="9" y="4" width="2" height="1" fill="#1a1a1a" />
      {/* glasses frame */}
      <rect x="4" y="5" width="3" height="2" fill="#2c2c2c" />
      <rect x="9" y="5" width="3" height="2" fill="#2c2c2c" />
      <rect x="7" y="5" width="2" height="1" fill="#2c2c2c" />
      {/* glasses lenses */}
      <rect x="5" y="6" width="1" height="1" fill="#b8d8e8" />
      <rect x="10" y="6" width="1" height="1" fill="#b8d8e8" />
      {/* mouth */}
      <rect x="7" y="8" width="2" height="1" fill="#a0522d" />
      {/* neck */}
      <rect x="6" y="9" width="4" height="1" fill="#f4c8a0" />
      {/* black tshirt */}
      <rect x="3" y="10" width="10" height="4" fill="#1a1a1a" />
      <rect x="2" y="11" width="1" height="3" fill="#1a1a1a" />
      <rect x="13" y="11" width="1" height="3" fill="#1a1a1a" />
      {/* shirt highlight */}
      <rect x="4" y="10" width="8" height="1" fill="#2c2c2c" />
      {/* arms */}
      <rect x="2" y="14" width="2" height="1" fill="#f4c8a0" />
      <rect x="12" y="14" width="2" height="1" fill="#f4c8a0" />
      {/* pants */}
      <rect x="4" y="14" width="8" height="2" fill="#3d2817" />
      <rect x="5" y="15" width="2" height="1" fill="#1a1a1a" />
      <rect x="9" y="15" width="2" height="1" fill="#1a1a1a" />
    </svg>
  );
}
