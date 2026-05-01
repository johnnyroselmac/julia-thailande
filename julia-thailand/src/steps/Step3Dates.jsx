import { useState } from "react";

const SEASONS = [
  { id: "high", name: "Haute saison", emoji: "☀️", months: "Nov → Fév", tip: "Ciel bleu garanti, prix plus élevés" },
  { id: "mid", name: "Intermédiaire", emoji: "🌤️", months: "Mar → Mai · Sep → Oct", tip: "Bon compromis météo/prix" },
  { id: "rainy", name: "Saison des pluies", emoji: "🌧️", months: "Juin → Août", tip: "Pluies l'après-midi, tarifs réduits" },
];

const REGIONS = [
  { id: "europe", name: "Europe", examples: "Paris, Lyon, Bruxelles, Genève..." },
  { id: "north_america", name: "Amérique du Nord", examples: "Montréal, New York, Los Angeles..." },
  { id: "australia", name: "Australie / NZ", examples: "Sydney, Melbourne, Auckland..." },
  { id: "middle_east", name: "Moyen-Orient", examples: "Dubaï, Riyad, Beyrouth..." },
  { id: "asia", name: "Asie", examples: "Singapour, Tokyo, Hong Kong..." },
  { id: "default", name: "Autre", examples: "Autre région" },
];

const DURATIONS = [7, 10, 12, 14, 17, 21, 28];

export default function Step3Dates({ answers, updateAnswers, nextStep, prevStep, data }) {
  const { dates } = answers;
  const [useExactDates, setUseExactDates] = useState(dates.arrivalEarliest !== "");

  const update = (field, val) => {
    updateAnswers("dates", { ...dates, [field]: val });
  };

  const tips = data.tips.step3;
  const hasFlightWarning = dates.arrivalEarliest && (
    dates.arrivalEarliest.includes("04-13") || dates.arrivalEarliest.includes("04-14") || dates.arrivalEarliest.includes("04-15")
  );

  const payingTravelers = answers.travelers.adults + answers.travelers.teens + (answers.travelers.children || 0);

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Dates & Vols</h2>
        <p className="step-subtitle">Commençons par votre fenêtre de voyage</p>
      </div>

      {/* Duration selector */}
      <div className="section-label">Durée souhaitée du voyage</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {DURATIONS.map(d => (
          <button
            key={d}
            onClick={() => update("durationDays", d)}
            style={{
              padding: "8px 14px",
              borderRadius: 100,
              border: `1.5px solid ${dates.durationDays === d ? "var(--brown)" : "var(--border)"}`,
              background: dates.durationDays === d ? "var(--brown)" : "var(--white)",
              color: dates.durationDays === d ? "var(--caramel)" : "var(--text)",
              fontSize: 13,
              fontFamily: "DM Sans, sans-serif",
              cursor: "pointer",
              fontWeight: 600,
              transition: "all 0.2s"
            }}
          >{d} jours</button>
        ))}
        <button
          onClick={() => update("durationDays", 0)}
          style={{
            padding: "8px 14px",
            borderRadius: 100,
            border: `1.5px solid ${dates.durationDays === 0 ? "var(--brown)" : "var(--border)"}`,
            background: dates.durationDays === 0 ? "var(--brown)" : "var(--white)",
            color: dates.durationDays === 0 ? "var(--caramel)" : "var(--text)",
            fontSize: 13,
            fontFamily: "DM Sans, sans-serif",
            cursor: "pointer",
            fontWeight: 600,
            transition: "all 0.2s"
          }}>Autre</button>
      </div>

      {dates.durationDays === 0 && (
        <div className="input-group">
          <label className="input-label">Nombre de jours</label>
          <input className="input-field" type="number" placeholder="Ex: 18" min={1} max={60}
            onChange={e => update("durationDays", parseInt(e.target.value) || 0)} />
        </div>
      )}

      {/* Season or dates */}
      <div className="mode-tabs" style={{ marginTop: 4 }}>
        <button className={`mode-tab ${!useExactDates ? "active" : ""}`} onClick={() => setUseExactDates(false)}>Je choisis ma saison</button>
        <button className={`mode-tab ${useExactDates ? "active" : ""}`} onClick={() => setUseExactDates(true)}>J'ai mes dates</button>
      </div>

      {!useExactDates && (
        <div className="season-grid">
          {SEASONS.map(s => (
            <div key={s.id} className={`season-card ${dates.season === s.id ? "selected" : ""}`}
              onClick={() => update("season", s.id)}>
              <div className="season-emoji">{s.emoji}</div>
              <div className="season-name">{s.name}</div>
              <div className="season-months" style={{ fontSize: 10 }}>{s.months}</div>
            </div>
          ))}
        </div>
      )}

      {useExactDates && (
        <>
          <div className="input-group">
            <label className="input-label">📅 Date d'arrivée (au plus tôt)</label>
            <input className="input-field" type="date" value={dates.arrivalEarliest}
              onChange={e => update("arrivalEarliest", e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">🏠 Date de retour (au plus tard)</label>
            <input className="input-field" type="date" value={dates.returnLatest}
              onChange={e => update("returnLatest", e.target.value)} />
          </div>
          {hasFlightWarning && (
            <div className="warning-box">
              <div className="warning-title">⚠️ Songkran — 13 au 15 avril</div>
              <div className="warning-text">Période la plus chargée de l'année. Les hôtels se réservent 6 mois à l'avance et les prix peuvent tripler. Prévoyez tôt !</div>
            </div>
          )}
        </>
      )}

      <div className="divider" />

      {/* Flights section */}
      <div className="section-label">Vols internationaux</div>

      <div className="toggle-row" onClick={() => update("hasFlights", !dates.hasFlights)}>
        <div className="toggle-info">
          <div className="toggle-name">J'ai déjà mes billets d'avion</div>
          <div className="toggle-sub">Je connais le prix exact payé</div>
        </div>
        <div className={`toggle-switch ${dates.hasFlights ? "on" : ""}`} />
      </div>

      {dates.hasFlights ? (
        <div className="input-group" style={{ marginTop: 12 }}>
          <label className="input-label">Prix total des billets payés (tous les voyageurs, A/R)</label>
          <input className="input-field" type="number" placeholder="Ex: 1400" min={0}
            value={dates.flightPricePaid || ""}
            onChange={e => update("flightPricePaid", parseInt(e.target.value) || 0)} />
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>Ce montant sera inclus dans votre budget total.</div>
        </div>
      ) : (
        <>
          <div className="input-group" style={{ marginTop: 12 }}>
            <label className="input-label">🏙️ Ville de départ</label>
            <input className="input-field" type="text" placeholder="Ex : Paris, Bruxelles, Genève..."
              value={dates.departureCity}
              onChange={e => update("departureCity", e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">🌍 Région de départ</label>
            <select className="select-field" value={dates.departureRegion}
              onChange={e => update("departureRegion", e.target.value)}>
              {REGIONS.map(r => (
                <option key={r.id} value={r.id}>{r.name} — {r.examples}</option>
              ))}
            </select>
          </div>
          {(() => {
            const est = data.flight_estimates[dates.departureRegion] || data.flight_estimates.default;
            return (
              <div className="success-box">
                <span className="success-icon">✈️</span>
                <div className="success-content">
                  <div className="success-title">Estimation vols depuis {dates.departureCity || "votre ville"}</div>
                  <div className="success-text">
                    Environ {est.low * payingTravelers}€ – {est.mid * payingTravelers}€ pour {payingTravelers} voyageur{payingTravelers > 1 ? "s" : ""} (A/R, économique).
                    Je calculerai avec {est.low}€/pers pour rester prudent.
                  </div>
                </div>
              </div>
            );
          })()}
        </>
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
        <button className="btn-next" onClick={nextStep}
          disabled={!dates.durationDays && dates.durationDays !== 0}>
          Continuer →
        </button>
      </div>
    </div>
  );
}
