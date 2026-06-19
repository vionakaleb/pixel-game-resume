import { useState, useEffect, useRef } from 'react';
import Building from './Building';
import Player from './Player';
import '../styles/TownMap.css';

export default function TownMap({ buildings, playerTarget, isWalking, zoomTransition, onSelectBuilding }) {
  const [playerPos, setPlayerPos] = useState({ x: 50, y: 50 });
  const animationRef = useRef();

  useEffect(() => {
    let raf;
    const animate = () => {
      setPlayerPos(prev => {
        const dx = playerTarget.x - prev.x;
        const dy = playerTarget.y - prev.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.4) return prev;
        const speed = Math.min(0.08, dist * 0.06);
        return {
          x: prev.x + dx * speed,
          y: prev.y + dy * speed,
        };
      });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [playerTarget]);

  const facingRight = playerTarget.x >= playerPos.x;

  return (
    <div className={`townmap ${zoomTransition ? 'zooming' : ''}`}>
      {/* sky and clouds */}
      <div className="sky-layer">
        <div className="cloud cloud-1">☁️</div>
        <div className="cloud cloud-2">☁️</div>
        <div className="cloud cloud-3">☁️</div>
      </div>

      {/* ground texture */}
      <div className="ground-layer">
        {Array.from({ length: 60 }).map((_, i) => {
          const left = (i * 137) % 100;
          const top = (i * 73) % 100;
          const kind = i % 5;
          return (
            <div
              key={i}
              className={`deco deco-${kind}`}
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              {kind === 0 ? '🌿' : kind === 1 ? '🌾' : kind === 2 ? '🌼' : kind === 3 ? '🌷' : '🍃'}
            </div>
          );
        })}
      </div>

      {/* paths connecting buildings */}
      <svg className="paths-layer" viewBox="0 0 100 100" preserveAspectRatio="none">
        {buildings.map(b => (
          <line
            key={b.id}
            x1="50" y1="50"
            x2={b.x} y2={b.y}
            stroke="#d4b483"
            strokeWidth="0.8"
            strokeDasharray="1 1.5"
            opacity="0.6"
          />
        ))}
      </svg>

      {/* buildings */}
      {buildings.map(b => (
        <Building
          key={b.id}
          building={b}
          onClick={() => onSelectBuilding(b.id)}
        />
      ))}

      {/* player */}
      <Player
        x={playerPos.x}
        y={playerPos.y}
        walking={isWalking}
        facingRight={facingRight}
      />

      {/* corner water */}
      <div className="water-corner" aria-hidden="true">
        <div className="water-tile" />
      </div>
    </div>
  );
}
