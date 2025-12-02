import { StarIcon, LocationIcon, BuildingIcon, InfoIcon, BedIcon, CheckCircleIcon } from "./Icons";

function HotelList({ hotels, selectedHotel, onSelectHotel }) {
  if (!hotels || !hotels.hotel) {
    return (
      <div className="empty-state">
        <p>Aucun hôtel disponible</p>
      </div>
    );
  }

  const renderStars = (count) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className="star">
        <StarIcon size={18} color="#f59e0b" filled={i < count} />
      </span>
    ));
  };

  return (
    <div>
      <h2 className="section-title">Liste des Hôtels</h2>
      <div className="hotels-grid">
        {hotels.hotel.map((hotel) => {
          const isSelected = selectedHotel?.id === hotel.id;
          const services = hotel.services?.service || [];
          const chambresCount = hotel.chambres?.chambre?.length || 0;
          const availableRooms = hotel.chambres?.chambre?.filter(
            (ch) => ch.disponible === "oui"
          ).length || 0;

          return (
            <div
              key={hotel.id}
              className={`hotel-card ${isSelected ? "selected" : ""}`}
              onClick={() => onSelectHotel(hotel)}
            >
              <div className="hotel-header">
                <h3 className="hotel-name">{hotel.nom}</h3>
                <div className="stars-container">
                  {renderStars(parseInt(hotel.etoiles))}
                </div>
              </div>

              <div className="hotel-info">
                <div className="info-item">
                  <span className="info-icon">
                    <LocationIcon size={18} color="var(--primary-color)" />
                  </span>
                  <span>
                    <strong>Ville:</strong> {hotel.ville}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-icon">
                    <BuildingIcon size={18} color="var(--primary-color)" />
                  </span>
                  <span>{hotel.adresse}</span>
                </div>
                {hotel.description && (
                  <div className="info-item">
                    <span className="info-icon">
                      <InfoIcon size={18} color="var(--primary-color)" />
                    </span>
                    <span>{hotel.description}</span>
                  </div>
                )}
              </div>

              {services.length > 0 && (
                <div className="hotel-services">
                  <div className="services-label">Services:</div>
                  <div className="services-tags">
                    {services.slice(0, 4).map((service, index) => (
                      <span key={index} className="service-tag">
                        {service}
                      </span>
                    ))}
                    {services.length > 4 && (
                      <span className="service-tag">+{services.length - 4}</span>
                    )}
                  </div>
                </div>
              )}

              <div className="hotel-stats">
                <div className="stat-item">
                  <BedIcon size={20} color="var(--primary-color)" />
                  <div className="stat-value">{chambresCount}</div>
                  <div className="stat-label">Chambres</div>
                </div>
                <div className="stat-item">
                  <CheckCircleIcon size={20} color="var(--secondary-color)" />
                  <div className="stat-value">{availableRooms}</div>
                  <div className="stat-label">Disponibles</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HotelList;
