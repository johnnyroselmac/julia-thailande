export default function Step6Pace({ answers, updateAnswers, nextStep, prevStep, data }) {
  const tips = data.tips.step6;

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Quel rythme de voyage ?</h2>
        <p className="step-subtitle">Cela influence le budget activités et la fatigue accumulée</p>
      </div>

      {data.trip_pace.map(pace => (
        <div
          key={pace.id}
          className={`option-card ${answers.pace === pace.id ? "selected" : ""}`}
          onClick={() => {
            updateAnswers("pace", pace.id);
            setTimeout(nextStep, 300);
          }}
        >
          <span className="option-emoji">{pace.emoji}</span>
          <div className="option-content">
            <div className="option-name">{pace.name}</div>
            <div className="option-desc">{pace.description}</div>
          </div>
        </div>
      ))}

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
        <button className="btn-next" onClick={nextStep} disabled={!answers.pace}>
          Continuer →
        </button>
      </div>
    </div>
  );
}
