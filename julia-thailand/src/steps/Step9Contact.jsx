export default function Step9Contact({ answers, updateAnswers, prevStep, goToResult, data }) {
  const { contact } = answers;
  const tips = data.tips.step9;

  const update = (field, val) => {
    updateAnswers("contact", { ...contact, [field]: val });
  };

  const isValid = contact.email && contact.whatsapp && contact.email.includes("@");

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Dernière étape !</h2>
        <p className="step-subtitle">Renseignez vos coordonnées pour accéder à votre récapitulatif</p>
      </div>

      <div style={{ background: "var(--white)", borderRadius: 14, border: "1.5px solid var(--border)", padding: "18px 20px", marginBottom: 20 }}>
        <div className="input-group">
          <label className="input-label">📧 Adresse email</label>
          <input className="input-field" type="email" placeholder="votre@email.com"
            value={contact.email}
            onChange={e => update("email", e.target.value)} />
        </div>
        <div className="input-group" style={{ marginBottom: 0 }}>
          <label className="input-label">📱 Numéro WhatsApp (avec indicatif)</label>
          <input className="input-field" type="tel" placeholder="Ex: +33 6 12 34 56 78"
            value={contact.whatsapp}
            onChange={e => update("whatsapp", e.target.value)} />
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6, lineHeight: 1.5 }}>
            Vos coordonnées sont utilisées uniquement pour vous envoyer votre récap et vous recontacter si vous le souhaitez.
          </div>
        </div>
      </div>

      <div style={{ background: "var(--cream-mid)", borderRadius: 14, padding: "16px 18px", border: "1px solid var(--cream-dark)", marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--brown)", marginBottom: 8 }}>🔒 Vos données restent privées</div>
        <div style={{ fontSize: 13, color: "var(--text-light)", lineHeight: 1.6 }}>
          Pas de newsletter, pas de spam. Vos informations sont utilisées uniquement par Julia pour préparer votre voyage sur mesure.
        </div>
      </div>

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
        <button className="btn-next" onClick={goToResult} disabled={!isValid}>
          Voir mon estimation →
        </button>
      </div>
    </div>
  );
}
