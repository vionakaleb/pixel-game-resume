import '../styles/Building.css';

const BUILDING_SPRITES = {
  about: AboutHouse,
  experience: OfficeBuilding,
  education: SchoolBuilding,
  certifications: ScrollHouse,
  projects: Workshop,
  skills: StarBarn,
  testimonials: TalkingHut,
  contact: Mailbox,
};

export default function Building({ building, onClick }) {
  const Sprite = BUILDING_SPRITES[building.id] || AboutHouse;

  return (
    <button
      className="building"
      style={{
        left: `${building.x}%`,
        top: `${building.y}%`,
      }}
      onClick={onClick}
      aria-label={`Visit ${building.label} building`}
    >
      <div className="building-sprite">
        <Sprite />
      </div>
      <div className="building-sign">{building.label}</div>
    </button>
  );
}

/* ============================== */
/* pixel-art SVG building sprites */
/* ============================== */

function AboutHouse() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* roof */}
      <polygon points="4,14 16,4 28,14" fill="#a0522d" />
      <polygon points="6,14 16,6 26,14" fill="#c4664a" />
      {/* chimney */}
      <rect x="22" y="6" width="3" height="6" fill="#6b3410" />
      <rect x="21" y="6" width="5" height="2" fill="#8b4423" />
      {/* walls */}
      <rect x="6" y="14" width="20" height="14" fill="#f4e8c1" />
      <rect x="6" y="14" width="20" height="2" fill="#d4c8a0" />
      {/* timber */}
      <rect x="6" y="14" width="2" height="14" fill="#6b3410" />
      <rect x="24" y="14" width="2" height="14" fill="#6b3410" />
      <rect x="6" y="20" width="20" height="1" fill="#6b3410" />
      {/* door */}
      <rect x="14" y="20" width="4" height="8" fill="#6b3410" />
      <rect x="15" y="22" width="2" height="1" fill="#d4a017" />
      {/* window left */}
      <rect x="9" y="16" width="3" height="3" fill="#4a90b8" />
      <rect x="10" y="16" width="1" height="3" fill="#3d2817" />
      {/* window right */}
      <rect x="20" y="16" width="3" height="3" fill="#4a90b8" />
      <rect x="21" y="16" width="1" height="3" fill="#3d2817" />
      {/* heart sign */}
      <rect x="15" y="17" width="2" height="1" fill="#c0392b" />
      <rect x="14" y="18" width="4" height="1" fill="#c0392b" />
      <rect x="15" y="19" width="2" height="1" fill="#c0392b" />
    </svg>
  );
}

function OfficeBuilding() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* roof */}
      <rect x="4" y="6" width="24" height="3" fill="#3d2817" />
      <rect x="5" y="5" width="22" height="1" fill="#5a3a1f" />
      {/* walls */}
      <rect x="6" y="9" width="20" height="19" fill="#b8c4d4" />
      {/* windows grid */}
      <rect x="8" y="11" width="3" height="3" fill="#4a90b8" />
      <rect x="13" y="11" width="3" height="3" fill="#f4d35e" />
      <rect x="18" y="11" width="3" height="3" fill="#4a90b8" />
      <rect x="22" y="11" width="2" height="3" fill="#4a90b8" />
      <rect x="8" y="16" width="3" height="3" fill="#f4d35e" />
      <rect x="13" y="16" width="3" height="3" fill="#4a90b8" />
      <rect x="18" y="16" width="3" height="3" fill="#4a90b8" />
      <rect x="22" y="16" width="2" height="3" fill="#f4d35e" />
      <rect x="8" y="21" width="3" height="3" fill="#4a90b8" />
      <rect x="13" y="21" width="3" height="3" fill="#4a90b8" />
      <rect x="18" y="21" width="3" height="3" fill="#f4d35e" />
      <rect x="22" y="21" width="2" height="3" fill="#4a90b8" />
      {/* door */}
      <rect x="14" y="25" width="4" height="3" fill="#3d2817" />
    </svg>
  );
}

function SchoolBuilding() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* roof */}
      <polygon points="3,12 16,4 29,12" fill="#8b1e10" />
      <polygon points="5,12 16,6 27,12" fill="#c0392b" />
      {/* bell tower */}
      <rect x="14" y="2" width="4" height="4" fill="#f4e8c1" />
      <rect x="13" y="0" width="6" height="2" fill="#d4a017" />
      <rect x="15" y="3" width="2" height="2" fill="#3d2817" />
      {/* walls */}
      <rect x="4" y="12" width="24" height="16" fill="#f4e8c1" />
      {/* columns */}
      <rect x="6" y="14" width="2" height="14" fill="#d4c8a0" />
      <rect x="12" y="14" width="2" height="14" fill="#d4c8a0" />
      <rect x="18" y="14" width="2" height="14" fill="#d4c8a0" />
      <rect x="24" y="14" width="2" height="14" fill="#d4c8a0" />
      {/* door */}
      <rect x="14" y="20" width="4" height="8" fill="#6b3410" />
      <rect x="14" y="20" width="4" height="2" fill="#3d2817" />
      {/* clock */}
      <rect x="14" y="14" width="4" height="4" fill="#fff" />
      <rect x="15" y="15" width="2" height="2" fill="#3d2817" />
      <rect x="15" y="15" width="1" height="1" fill="#c0392b" />
    </svg>
  );
}

function ScrollHouse() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* roof */}
      <polygon points="5,13 16,5 27,13" fill="#6b3410" />
      <polygon points="7,13 16,7 25,13" fill="#8b5a3c" />
      {/* walls */}
      <rect x="6" y="13" width="20" height="15" fill="#f4d35e" />
      <rect x="6" y="13" width="20" height="2" fill="#d4a017" />
      {/* scroll on wall */}
      <rect x="11" y="17" width="10" height="7" fill="#f4e8c1" />
      <rect x="10" y="17" width="1" height="7" fill="#8b5a3c" />
      <rect x="21" y="17" width="1" height="7" fill="#8b5a3c" />
      <rect x="12" y="19" width="6" height="1" fill="#3d2817" />
      <rect x="12" y="21" width="8" height="1" fill="#3d2817" />
      {/* gold seal */}
      <rect x="14" y="24" width="3" height="2" fill="#d4a017" />
      {/* door */}
      <rect x="14" y="25" width="4" height="3" fill="#6b3410" />
    </svg>
  );
}

function Workshop() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* big roof slanted */}
      <polygon points="2,14 16,5 30,14 28,16 4,16" fill="#3d2817" />
      <polygon points="4,14 16,7 28,14" fill="#5a3a1f" />
      {/* walls */}
      <rect x="4" y="14" width="24" height="14" fill="#8b5a3c" />
      {/* wood planks */}
      <rect x="4" y="18" width="24" height="1" fill="#6b3410" />
      <rect x="4" y="22" width="24" height="1" fill="#6b3410" />
      {/* big door / workshop opening */}
      <rect x="10" y="18" width="12" height="10" fill="#2c1810" />
      <rect x="11" y="19" width="10" height="2" fill="#4a90b8" />
      {/* tools hint */}
      <rect x="13" y="22" width="1" height="4" fill="#d4a017" />
      <rect x="12" y="22" width="3" height="1" fill="#a0a0a0" />
      <rect x="18" y="23" width="2" height="3" fill="#a0a0a0" />
      {/* small window */}
      <rect x="5" y="16" width="3" height="2" fill="#f4d35e" />
      <rect x="24" y="16" width="3" height="2" fill="#f4d35e" />
    </svg>
  );
}

function StarBarn() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* roof */}
      <polygon points="2,15 16,5 30,15" fill="#c0392b" />
      <polygon points="4,15 16,7 28,15" fill="#e85a4d" />
      {/* walls */}
      <rect x="4" y="15" width="24" height="13" fill="#a0522d" />
      <rect x="4" y="15" width="24" height="2" fill="#8b4423" />
      {/* white X pattern barn doors */}
      <rect x="12" y="19" width="8" height="9" fill="#f4e8c1" />
      <rect x="12" y="19" width="8" height="1" fill="#d4c8a0" />
      <rect x="15" y="19" width="2" height="9" fill="#8b5a3c" />
      {/* star */}
      <rect x="14" y="9" width="4" height="1" fill="#f4d35e" />
      <rect x="13" y="10" width="6" height="1" fill="#f4d35e" />
      <rect x="14" y="11" width="4" height="1" fill="#f4d35e" />
      <rect x="13" y="12" width="2" height="1" fill="#f4d35e" />
      <rect x="17" y="12" width="2" height="1" fill="#f4d35e" />
    </svg>
  );
}

function TalkingHut() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* roof rounded */}
      <rect x="6" y="10" width="20" height="4" fill="#6fa356" />
      <rect x="4" y="12" width="24" height="2" fill="#4a7c3a" />
      <rect x="8" y="8" width="16" height="2" fill="#6fa356" />
      <rect x="10" y="6" width="12" height="2" fill="#6fa356" />
      {/* walls */}
      <rect x="6" y="14" width="20" height="14" fill="#e89cb8" />
      <rect x="6" y="14" width="20" height="2" fill="#c47896" />
      {/* speech bubble window */}
      <rect x="9" y="17" width="14" height="6" fill="#f4e8c1" />
      <rect x="11" y="19" width="2" height="1" fill="#3d2817" />
      <rect x="15" y="19" width="2" height="1" fill="#3d2817" />
      <rect x="19" y="19" width="2" height="1" fill="#3d2817" />
      <rect x="11" y="21" width="10" height="1" fill="#3d2817" />
      {/* door */}
      <rect x="14" y="24" width="4" height="4" fill="#6b3410" />
    </svg>
  );
}

function Mailbox() {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges">
      {/* small wooden post house with mailbox theme */}
      {/* roof */}
      <polygon points="4,13 16,5 28,13" fill="#4a7c3a" />
      <polygon points="6,13 16,7 26,13" fill="#6fa356" />
      {/* walls */}
      <rect x="6" y="13" width="20" height="15" fill="#c19a6b" />
      <rect x="6" y="13" width="20" height="2" fill="#8b6f47" />
      {/* big mailbox slot */}
      <rect x="11" y="17" width="10" height="6" fill="#c0392b" />
      <rect x="11" y="17" width="10" height="1" fill="#8b1e10" />
      <rect x="13" y="19" width="6" height="2" fill="#3d2817" />
      {/* envelope hint */}
      <rect x="14" y="19" width="4" height="2" fill="#f4e8c1" />
      <polygon points="14,19 16,20 18,19" fill="#3d2817" />
      {/* flag */}
      <rect x="22" y="14" width="1" height="6" fill="#3d2817" />
      <rect x="23" y="14" width="3" height="2" fill="#d4a017" />
      {/* door */}
      <rect x="14" y="24" width="4" height="4" fill="#6b3410" />
    </svg>
  );
}
