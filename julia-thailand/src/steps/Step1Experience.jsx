export default function Step1Experience({ answers, updateAnswers, nextStep, prevStep, data }) {
  const tips = data.tips.step1;

  const handleSelect = (val) => {
    updateAnswers("firstTime", val);
    setTimeout(nextStep, 300);
  };

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">C'est votre premier voyage en Thaïlande ?</h2>
        <p className="step-subtitle">Cette réponse ajuste les estimations — soyez honnête 😊</p>
      </div>

      <div
        className={`option-card ${answers.firstTime === true ? "selected" : ""}`}
        onClick={() => handleSelect(true)}
      >
        <span className="option-emoji">✈️</span>
        <div className="option-content">
          <div className="option-name">Première fois !</div>
          <div className="option-desc">Je pars à la découverte</div>
        </div>
      </div>

      <div
        className={`option-card ${answers.firstTime === false ? "selected" : ""}`}
        onClick={() => handleSelect(false)}
      >
        <span className="option-emoji">🔄</span>
        <div className="option-content">
          <div className="option-name">J'y suis déjà allé·e</div>
          <div className="option-desc">Je connais les bases</div>
        </div>
      </div>

      {answers.firstTime === true && (
        <div className="success-box" style={{ marginTop: 16 }}>
          <span className="success-icon">🎉</span>
          <div className="success-content">
            <div className="success-title">Bienvenue dans le club !</div>
            <div className="success-text">Les premiers voyageurs dépensent en moyenne 15-18% de plus — excitation, découvertes, quelques erreurs inévitables. Je prends ça en compte dans l'estimation.</div>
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
        <button className="btn-next" onClick={nextStep} disabled={answers.firstTime === null}>
          Continuer →
        </button>
      </div>
    </div>
  );
}
