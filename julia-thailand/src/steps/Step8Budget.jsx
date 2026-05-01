const BUDGETS = [
  { id: "b1", label: "Moins de 2 000 €", max: 2000, emoji: "🎒" },
  { id: "b2", label: "2 000 – 4 000 €", min: 2000, max: 4000, emoji: "🌴" },
  { id: "b3", label: "4 000 – 6 000 €", min: 4000, max: 6000, emoji: "🌟" },
  { id: "b4", label: "6 000 – 9 000 €", min: 6000, max: 9000, emoji: "✨" },
  { id: "b5", label: "9 000 – 12 000 €", min: 9000, max: 12000, emoji: "💎" },
  { id: "b6", label: "Plus de 12 000 €", min: 12000, emoji: "👑" },
];

const INCLUDES = [
  { id: "flights", label: "Vols internationaux (A/R)" },
  { id: "accommodation", label: "Hébergements" },
  { id: "transport", label: "Transports sur place (vols internes, ferries, taxis...)" },
  { id: "activities", label: "Activités et excursions" },
  { id: "shopping", label: "Shopping et imprévus" },
];

export default function Step8Budget({ answers, updateAnswers, nextStep, prevStep, data }) {
  const tips = data.tips.step8;
  const { budgetInfo } = answers;

  const toggleInclude = (id) => {
    const current = budgetInfo.includes || INCLUDES.map(i => i.id);
    if (current.includes(id)) {
      updateAnswers("budgetInfo", { ...budgetInfo, includes: current.filter(i => i !== id) });
    } else {
      updateAnswers("budgetInfo", { ...budgetInfo, includes: [...current, id] });
    }
  };

  const currentIncludes = budgetInfo.includes || INCLUDES.map(i => i.id);

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Votre budget global</h2>
        <p className="step-subtitle">Pour tous les voyageurs, tout compris</p>
      </div>

      <div style={{ background: "var(--white)", borderRadius: 14, border: "1.5px solid var(--border)", padding: "16px 18px", marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--brown)", marginBottom: 10 }}>Ce budget inclut :</div>
        {INCLUDES.map(inc => (
          <div key={inc.id} className="checkbox-row" onClick={() => toggleInclude(inc.id)}>
            <div className={`checkbox-box ${currentIncludes.includes(inc.id) ? "checked" : ""}`}>
              {currentIncludes.includes(inc.id) && <span style={{ color: "white", fontSize: 12 }}>✓</span>}
            </div>
            <span className="checkbox-text">{inc.label}</span>
          </div>
        ))}
        <div style={{ marginTop: 10, padding: "10px 12px", background: "var(--cream)", borderRadius: 8, fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>
          ℹ️ La nourriture n'est pas incluse car très variable en Thaïlande (1,50€ à 50€+ le repas). Prévoyez 15–40€/jour selon vos habitudes.
        </div>
      </div>

      <div className="section-label">Sélectionnez votre fourchette</div>

      {BUDGETS.map(b => (
        <div
          key={b.id}
          className={`budget-card ${budgetInfo.total === b.id ? "selected" : ""}`}
          onClick={() => updateAnswers("budgetInfo", { ...budgetInfo, total: b.id, includes: currentIncludes })}
        >
          <div style={{ fontSize: 20, marginBottom: 4 }}>{b.emoji}</div>
          <div className="budget-amount">{b.label}</div>
          <div className="budget-label">budget total · tous voyageurs confondus</div>
        </div>
      ))}

      {budgetInfo.total && (
        <div className="success-box" style={{ marginTop: 8 }}>
          <span className="success-icon">💡</span>
          <div className="success-content">
            <div className="success-title">Budget pris en compte</div>
            <div className="success-text">Je vais vérifier si votre sélection de destinations et d'hébergements est cohérente avec cette enveloppe et vous alerter si besoin.</div>
          </div>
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
        <button className="btn-next" onClick={nextStep} disabled={!budgetInfo.total}>
          Continuer →
        </button>
      </div>
    </div>
  );
}
