import '../styles/Player.css';

export default function Player({ x, y, walking, facingRight }) {
  return (
    <div
      className={`player ${walking ? 'walking' : ''}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -85%) scaleX(${facingRight ? 1 : -1})`,
      }}
    >
      <PlayerSprite />
      <div className="player-shadow" />
    </div>
  );
}

function PlayerSprite() {
  return (
    <svg viewBox="0 0 16 16" width="48" height="48" shapeRendering="crispEdges" className="player-sprite">
      {/* hair back */}
      <rect x="3" y="1" width="10" height="4" fill="#1a1a1a" />
      <rect x="2" y="2" width="1" height="5" fill="#1a1a1a" />
      <rect x="13" y="2" width="1" height="5" fill="#1a1a1a" />
      {/* face */}
      <rect x="4" y="3" width="8" height="5" fill="#f4c8a0" />
      {/* hair fringe */}
      <rect x="4" y="3" width="8" height="2" fill="#1a1a1a" />
      <rect x="5" y="4" width="2" height="1" fill="#1a1a1a" />
      <rect x="9" y="4" width="2" height="1" fill="#1a1a1a" />
      {/* glasses */}
      <rect x="4" y="5" width="3" height="2" fill="#2c2c2c" />
      <rect x="9" y="5" width="3" height="2" fill="#2c2c2c" />
      <rect x="7" y="5" width="2" height="1" fill="#2c2c2c" />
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
