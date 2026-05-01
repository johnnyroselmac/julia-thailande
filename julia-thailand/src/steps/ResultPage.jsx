import { calculateBudget, formatEur } from "../utils/budget";

const WHATSAPP_NUMBER = "+33600000000"; // À remplacer par le vrai numéro

export default function ResultPage({ answers, data, onBack }) {
  const result = calculateBudget(answers, data);
  const { travelers } = answers;

  const handleCTA = () => {
    const message = encodeURIComponent(
      `Bonjour Julia ! Je viens de remplir votre calculateur de budget Thaïlande 🌴\n\n` +
      `Mon voyage : ${result.nights + 1} jours${result.destinations.length > 0 ? ` · ${result.destinations.join(", ")}` : ""}\n` +
      `Budget estimé : ${formatEur(result.grandTotal)} pour ${result.totalPeople} voyageur${result.totalPeople > 1 ? "s" : ""}\n\n` +
      `Je serais intéressé·e par votre accompagnement pour organiser ce voyage !`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${message}`, "_blank");
  };

  const handleInstagram = () => {
    window.open(`https://instagram.com/${data.brand.instagram}`, "_blank");
  };

  return (
    <div className="result-page">
      <div className="result-header">
        <div style={{ fontSize: 13, color: "var(--cream-dark)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.75 }}>Julia Thaïlande</div>
        <div className="result-title">Votre estimation</div>
        <div className="result-subtitle">Basée sur vos réponses · Budget indicatif</div>
      </div>

      <div className="result-content">

        {/* TOTAL */}
        <div className="result-total-card">
          <div className="result-total-label">Budget total estimé</div>
          <div className="result-total-amount">{formatEur(result.grandTotal)}</div>
          <div className="result-total-sub">pour {result.totalPeople} voyageur{result.totalPeople > 1 ? "s" : ""} · {result.nights + 1} jours</div>
          {result.totalPeople > 1 && (
            <div className="result-per-person">≈ {formatEur(result.perPerson)} / personne</div>
          )}
        </div>

        {/* BUDGET ALERT */}
        {result.budgetAlert && (
          <div className={`warning-result`} style={{
            background: result.budgetAlert.type === "over" ? "#fef8ed" : "#edf5f0",
            borderColor: result.budgetAlert.type === "over" ? "var(--caramel)" : "#a8d4b6",
            color: result.budgetAlert.type === "over" ? "var(--brown)" : "var(--success)"
          }}>
            {result.budgetAlert.type === "over" ? "⚠️ " : "✅ "}{result.budgetAlert.message}
          </div>
        )}

        {/* ROUTE WARNINGS */}
        {result.routeWarnings.length > 0 && result.routeWarnings.map((w, i) => (
          <div className="warning-result" key={i}>⚠️ {w}</div>
        ))}

        {/* BREAKDOWN */}
        <div className="result-section">
          <div className="result-section-header">
            <span className="result-section-icon">✈️</span>
            <span className="result-section-title">Vols internationaux</span>
          </div>
          <div className="result-line">
            <span className="result-line-label">{result.intlFlights.note}</span>
            <span className="result-line-value highlight">{formatEur(result.intlFlights.total)}</span>
          </div>
        </div>

        {result.domesticFlights.total > 0 && (
          <div className="result-section">
            <div className="result-section-header">
              <span className="result-section-icon">🛫</span>
              <span className="result-section-title">Vols internes Thaïlande</span>
            </div>
            {result.domesticFlights.details.map((leg, i) => (
              <div className="result-line" key={i}>
                <span className="result-line-label">{leg.from} → {leg.to}</span>
                <span className="result-line-value">≈ {formatEur(leg.cost)}</span>
              </div>
            ))}
            <div className="result-line" style={{ background: "var(--cream)", fontWeight: 700 }}>
              <span className="result-line-label">Total vols internes</span>
              <span className="result-line-value highlight">{formatEur(result.domesticFlights.total)}</span>
            </div>
          </div>
        )}

        <div className="result-section">
          <div className="result-section-header">
            <span className="result-section-icon">🏨</span>
            <span className="result-section-title">Hébergements</span>
          </div>
          <div className="result-line">
            <span className="result-line-label">{result.accommodation.style}</span>
            <span className="result-line-value">{formatEur(result.accommodation.perNight)}/nuit</span>
          </div>
          <div className="result-line">
            <span className="result-line-label">{result.accommodation.nights} nuits</span>
            <span className="result-line-value highlight">{formatEur(result.accommodation.total)}</span>
          </div>
        </div>

        {result.activities.total > 0 && (
          <div className="result-section">
            <div className="result-section-header">
              <span className="result-section-icon">🎯</span>
              <span className="result-section-title">Activités & Excursions</span>
            </div>
            {result.activities.details.slice(0, 5).map((act, i) => (
              <div className="result-line" key={i}>
                <span className="result-line-label">{act.emoji} {act.name}</span>
                <span className="result-line-value">≈ {formatEur(act.estimatedTotal)}</span>
              </div>
            ))}
            <div className="result-line" style={{ background: "var(--cream)" }}>
              <span className="result-line-label">Total activités</span>
              <span className="result-line-value highlight">{formatEur(result.activities.total)}</span>
            </div>
          </div>
        )}

        <div className="result-section">
          <div className="result-section-header">
            <span className="result-section-icon">🛺</span>
            <span className="result-section-title">Transports locaux</span>
          </div>
          <div className="result-line">
            <span className="result-line-label">Grab, tuk-tuk, ferries, bus locaux</span>
            <span className="result-line-value highlight">{formatEur(result.groundTransport.total)}</span>
          </div>
        </div>

        {/* FOOD DISCLAIMER */}
        <div className="food-disclaimer">
          🍜 <strong>Nourriture non incluse</strong> — En Thaïlande, la fourchette est tellement large (1,50€ le pad thaï de rue à 50€+ dans un restaurant de plage) que toute estimation serait fausse. Prévoyez <strong>15–40€/jour/personne</strong> selon vos habitudes.
        </div>

        {/* DESTINATIONS RECAP */}
        {result.destinations.length > 0 && (
          <div className="result-section">
            <div className="result-section-header">
              <span className="result-section-icon">🗺️</span>
              <span className="result-section-title">Votre itinéraire</span>
            </div>
            <div className="result-line">
              <span className="result-line-label">{result.destinations.join(" → ")}</span>
              <span className="result-line-value">{result.nights + 1} jours</span>
            </div>
          </div>
        )}

        {/* PER PERSON */}
        {result.totalPeople > 1 && (
          <div className="result-section">
            <div className="result-section-header">
              <span className="result-section-icon">👤</span>
              <span className="result-section-title">Détail par voyageur</span>
            </div>
            <div className="result-line">
              <span className="result-line-label">Par adulte (estimation moyenne)</span>
              <span className="result-line-value highlight">{formatEur(result.perAdult)}</span>
            </div>
            {(travelers.teens > 0 || travelers.children > 0) && (
              <div className="result-line">
                <span className="result-line-label">Les enfants paient les vols (2 ans+)</span>
                <span className="result-line-value">inclus</span>
              </div>
            )}
          </div>
        )}

        {/* CTA CARD */}
        <div className="cta-card">
          <div className="cta-title">Voyager mieux pour le même budget 🌴</div>
          <div className="cta-text">
            Cette estimation est un point de départ. Avec mes partenaires locaux et ma connaissance terrain, je vous fais souvent économiser sur certains postes tout en améliorant l'expérience.
          </div>
          <div className="cta-example">
            💡 <strong>Exemple concret :</strong> Un tour en bateau groupé à 30€/pers avec 20 touristes. Avec mon contact local : bateau <em>privé</em> 2h pour 45€ au total. Même budget, expérience incomparable.
          </div>
          <button className="btn-cta-primary" onClick={handleCTA}>
            🌴 Je veux que Julia organise mon voyage
          </button>
          <button className="btn-cta-secondary" onClick={handleInstagram}>
            📸 Me contacter sur Instagram @juliathailande
          </button>
        </div>

        {/* FOOTER */}
        <div style={{ textAlign: "center", fontSize: 12, color: "var(--text-muted)", lineHeight: 1.7, padding: "8px 0" }}>
          <div>Julia Thaïlande · Depuis Bangkok · Experte depuis 2 ans sur place</div>
          <div style={{ marginTop: 4 }}>Ces estimations sont indicatives et basées sur les fourchettes basses du marché.</div>
        </div>

      </div>
    </div>
  );
}
