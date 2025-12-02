import { ArrowUpIcon, EyeIcon, CheckCircleIcon, XCircleIcon, BedIcon } from "./Icons";

function ChambreList({ hotel, chambres }) {
  if (!hotel) {
    return (
      <div className="chambres-section">
        <div className="empty-state">
          <ArrowUpIcon size={32} color="var(--text-secondary)" />
          <p>Sélectionnez un hôtel pour voir les chambres disponibles</p>
        </div>
      </div>
    );
  }

  if (!chambres || !chambres.chambre || chambres.chambre.length === 0) {
    return (
      <div className="chambres-section">
        <h2 className="section-title">Chambres - {hotel.nom}</h2>
        <div className="empty-state">
          <p>Aucune chambre disponible pour cet hôtel</p>
        </div>
      </div>
    );
  }

  const getTypeLabel = (type) => {
    const types = {
      single: "Simple",
      double: "Double",
      suite: "Suite",
    };
    return types[type] || type;
  };

  return (
    <div className="chambres-section">
      <h2 className="section-title">
        Chambres - {hotel.nom}
        <span style={{ fontSize: "1rem", fontWeight: "400", color: "var(--text-secondary)", marginLeft: "0.5rem" }}>
          ({chambres.chambre.length} chambre{chambres.chambre.length > 1 ? "s" : ""})
        </span>
      </h2>
      
      <div className="chambres-grid">
        {chambres.chambre.map((ch) => (
          <div key={ch.numero} className="chambre-card">
            <div className="chambre-header">
              <div className="chambre-number">Chambre N°{ch.numero}</div>
              <div className="chambre-type">{getTypeLabel(ch.type)}</div>
            </div>

            <div className="chambre-price">
              {ch.prix} <span>MAD / nuit</span>
            </div>

            <div className="chambre-details">
              <div className="detail-item">
                <EyeIcon size={18} color="var(--text-secondary)" />
                <span><strong>Vue:</strong> {ch.vue}</span>
              </div>
            </div>

            <div
              className={`availability-badge ${
                ch.disponible === "oui" ? "available" : "occupied"
              }`}
            >
              {ch.disponible === "oui" ? (
                <CheckCircleIcon size={16} color="#065f46" />
              ) : (
                <XCircleIcon size={16} color="#991b1b" />
              )}
              {ch.disponible === "oui" ? "Disponible" : "Occupée"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChambreList;
