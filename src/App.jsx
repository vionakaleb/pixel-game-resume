import { useState, useEffect } from 'react';
import { resumeData } from '../data/resumeData';
import { BUILDINGS } from '../data/buildings';
import { EventBus } from '../game/EventBus';
import WelcomeHeadline from '../components/WelcomeHeadline';
import PhaserGame from '../components/PhaserGame';
import Sidebar from '../components/Sidebar';
import InfoModal from '../components/InfoModal';
import '../styles/App.css';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeBuilding, setActiveBuilding] = useState(null);

  useEffect(() => {
    const onArrive = (id) => setActiveBuilding(id);
    EventBus.on('arrived-at-building', onArrive);
    return () => EventBus.off('arrived-at-building', onArrive);
  }, []);

  const handleSelectBuilding = (id) => {
    EventBus.emit('select-building', id);
  };

  const handleCloseModal = () => {
    setActiveBuilding(null);
    EventBus.emit('modal-closed');
  };

  return (
    <div className="app">
      <PhaserGame />

      {showWelcome && (
        <WelcomeHeadline
          name={resumeData.main.name}
          description={resumeData.main.description}
          headline={resumeData.main.headline}
          onClose={() => setShowWelcome(false)}
        />
      )}

      <Sidebar
        buildings={BUILDINGS}
        activeBuilding={activeBuilding}
        onSelect={handleSelectBuilding}
      />

      <div className="control-hint">
        <span>WASD / Arrows to move</span>
        <span>·</span>
        <span>Click a building to visit</span>
      </div>

      {activeBuilding && (
        <InfoModal
          buildingId={activeBuilding}
          data={resumeData}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
