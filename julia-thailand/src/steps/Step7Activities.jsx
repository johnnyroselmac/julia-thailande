export default function Step7Activities({ answers, updateAnswers, nextStep, prevStep, data }) {
  const tips = data.tips.step7;

  const toggle = (id) => {
    const current = answers.activities;
    if (current.includes(id)) {
      updateAnswers("activities", current.filter(a => a !== id));
    } else {
      updateAnswers("activities", [...current, id]);
    }
  };

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Vos activités</h2>
        <p className="step-subtitle">Sélectionnez tout ce qui vous attire — plusieurs choix possibles</p>
      </div>

      <div className="chips-grid">
        {data.activities.map(activity => (
          <div
            key={activity.id}
            className={`chip ${answers.activities.includes(activity.id) ? "selected" : ""}`}
            onClick={() => toggle(activity.id)}
          >
            <span>{activity.emoji}</span>
            <span>{activity.name}</span>
          </div>
        ))}
      </div>

      {answers.activities.length > 0 && (
        <div className="success-box" style={{ marginTop: 16 }}>
          <span className="success-icon">🎯</span>
          <div className="success-content">
            <div className="success-title">{answers.activities.length} activité{answers.activities.length > 1 ? "s" : ""} sélectionnée{answers.activities.length > 1 ? "s" : ""}</div>
            <div className="success-text">Ces activités seront intégrées dans votre estimation journalière.</div>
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
        <button className="btn-next" onClick={nextStep}>
          {answers.activities.length === 0 ? "Passer cette étape →" : "Continuer →"}
        </button>
      </div>
    </div>
  );
}
