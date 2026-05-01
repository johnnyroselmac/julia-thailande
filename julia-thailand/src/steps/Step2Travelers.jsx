export default function Step2Travelers({ answers, updateAnswers, nextStep, prevStep, data }) {
  const { travelers } = answers;
  const tips = data.tips.step2;

  const update = (field, delta) => {
    const val = Math.max(0, travelers[field] + delta);
    if (field === "adults" && val < 1) return;
    updateAnswers("travelers", { ...travelers, [field]: val });
  };

  const total = travelers.adults + travelers.teens + travelers.children;

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Qui part en Thaïlande ?</h2>
        <p className="step-subtitle">Commençons par le commencement ✨</p>
      </div>

      {[
        { key: "adults", name: "Adultes", sub: "18 ans et plus", emoji: "👤", min: 1 },
        { key: "teens", name: "Adolescents", sub: "12 à 17 ans", emoji: "🧒", min: 0 },
        { key: "children", name: "Enfants", sub: "2 à 11 ans", emoji: "👶", min: 0 },
      ].map(({ key, name, sub, emoji, min }) => (
        <div className="counter-row" key={key}>
          <div className="counter-label">
            <div className="counter-name">{emoji} {name}</div>
            <div className="counter-sub">{sub}</div>
          </div>
          <div className="counter-controls">
            <button className="counter-btn" onClick={() => update(key, -1)} disabled={travelers[key] <= min}>−</button>
            <span className="counter-value">{travelers[key]}</span>
            <button className="counter-btn" onClick={() => update(key, 1)}>+</button>
          </div>
        </div>
      ))}

      {total > 0 && (
        <div className="success-box" style={{ marginTop: 8 }}>
          <span className="success-icon">👥</span>
          <div className="success-content">
            <div className="success-title">{total} voyageur{total > 1 ? "s" : ""} au total</div>
            <div className="success-text">Le budget sera calculé pour {travelers.adults} adulte{travelers.adults > 1 ? "s" : ""}{travelers.teens > 0 ? `, ${travelers.teens} ado${travelers.teens > 1 ? "s" : ""}` : ""}{travelers.children > 0 ? ` et ${travelers.children} enfant${travelers.children > 1 ? "s" : ""}` : ""}.</div>
          </div>
        </div>
      )}

      {(travelers.children > 0 || travelers.teens > 0) && (
        <div className="warning-box" style={{ marginTop: 10 }}>
          <div className="warning-title">⚠️ Enfants et vols</div>
          <div className="warning-text">Les enfants de plus de 2 ans paient un billet d'avion plein tarif (ou réduit selon compagnies). Je l'intègre dans le calcul.</div>
        </div>
      )}

      <div className="tips-section">
        {tips.map((tip, i) => (
          <div className="tip-box" key={i}>
            <div className="tip-title">💡 {tip.title}</div>
            <div className="tip-text">{tip.text}</div>
          </div>
        ))}
      </div>

      <div className="nav-buttons">
        <button className="btn-back" onClick={prevStep}>← Retour</button>
        <button className="btn-next" onClick={nextStep}>Continuer →</button>
      </div>
    </div>
  );
}
