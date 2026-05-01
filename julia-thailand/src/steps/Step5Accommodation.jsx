export default function Step5Accommodation({ answers, updateAnswers, nextStep, prevStep, data }) {
  const tips = data.tips.step5;

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Quel style d'hébergement ?</h2>
        <p className="step-subtitle">Choisissez le profil qui vous ressemble 🎯</p>
      </div>

      {data.accommodation_styles.map(style => (
        <div
          key={style.id}
          className={`option-card ${answers.accommodation === style.id ? "selected" : ""}`}
          onClick={() => {
            updateAnswers("accommodation", style.id);
            setTimeout(nextStep, 300);
          }}
        >
          <span className="option-emoji">{style.emoji}</span>
          <div className="option-content">
            <div className="option-name">{style.name}</div>
            <div className="option-desc">{style.description}</div>
            <div className="option-badge">{style.price_display} · par nuit</div>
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
        <button className="btn-next" onClick={nextStep} disabled={!answers.accommodation}>
          Continuer →
        </button>
      </div>
    </div>
  );
}
