import { useState } from "react";
import { useJSON } from "./data/utils/jsonLoader";
import HotelList from "./components/HotelList";
import ChambreList from "./components/ChambreList";
import hotelsData from "./data/hotels.json";
import { HotelIcon, CheckCircleIcon } from "./components/Icons";
import "./index.css";

function App() {
  const { data } = useJSON(hotelsData);
  const [selectedHotel, setSelectedHotel] = useState(null);

  if (!data) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <h2>Chargement des données...</h2>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-icon">
          <HotelIcon size={40} color="white" />
        </div>
        <h1>Gestion des Hôtels</h1>
        <p>Système de gestion et réservation d'hôtels</p>
      </header>

      <main className="app-content">
        <div className="controls-bar">
          <button 
            className="btn btn-primary"
            onClick={() => setSelectedHotel(null)}
            disabled={!selectedHotel}
          >
            <HotelIcon size={18} color="white" />
            Voir Tous les Hôtels
          </button>
          {selectedHotel && (
            <div className="selected-hotel-info">
              <CheckCircleIcon size={18} color="var(--primary-color)" />
              <span>Hôtel sélectionné: <strong>{selectedHotel.nom}</strong></span>
            </div>
          )}
        </div>

        <HotelList
          hotels={data.hotels}
          selectedHotel={selectedHotel}
          onSelectHotel={(hotel) => setSelectedHotel(hotel)}
        />

        <ChambreList 
          hotel={selectedHotel}
          chambres={selectedHotel?.chambres} 
        />
      </main>
    </div>
  );
}

export default App;
