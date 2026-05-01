import { useState } from "react";

export default function Step4Destinations({ answers, updateAnswers, nextStep, prevStep, data }) {
  const [mode, setMode] = useState(answers.destinationMode || "choose");

  const toggleDest = (id) => {
    const current = answers.selectedDestinations;
    if (current.includes(id)) {
      updateAnswers("selectedDestinations", current.filter(d => d !== id));
    } else {
      updateAnswers("selectedDestinations", [...current, id]);
    }
  };

  const toggleProfile = (id) => {
    const current = answers.travelProfiles;
    if (current.includes(id)) {
      updateAnswers("travelProfiles", current.filter(p => p !== id));
    } else {
      updateAnswers("travelProfiles", [...current, id]);
    }
  };

  const handleModeChange = (m) => {
    setMode(m);
    updateAnswers("destinationMode", m);
    updateAnswers("selectedDestinations", []);
    updateAnswers("travelProfiles", []);
  };

  const selectedDests = answers.selectedDestinations;
  const tips = data.tips.step4_regions;
  const profileTips = data.tips.step4_profile;

  // Flight warnings
  const warnings = [];
  if (selectedDests.length >= 2) {
    data.domestic_routes.warnings.forEach(w => {
      if (selectedDests.includes(w.from) && selectedDests.includes(w.to)) {
        warnings.push(w.message);
      }
    });
    // Generic warning if many destinations
    if (selectedDests.length >= 4) {
      warnings.push("Avec " + selectedDests.length + " destinations, les transports représentent une part importante du temps. Je vérifierai que l'itinéraire est bien optimisé.");
    }
  }

  // Group destinations by region
  const byRegion = {};
  data.destinations.forEach(d => {
    if (!byRegion[d.region]) byRegion[d.region] = [];
    byRegion[d.region].push(d);
  });

  const canContinue = mode === "choose"
    ? selectedDests.length >= 1
    : answers.travelProfiles.length >= 1;

  return (
    <div>
      <div className="step-header">
        <h2 className="step-title">Vos destinations</h2>
        <p className="step-subtitle">Sélectionnez toutes vos étapes ou laissez-moi vous guider</p>
      </div>

      <div className="mode-tabs">
        <button className={`mode-tab ${mode === "choose" ? "active" : ""}`} onClick={() => handleModeChange("choose")}>
          Je choisis mes étapes
        </button>
        <button className={`mode-tab ${mode === "guided" ? "active" : ""}`} onClick={() => handleModeChange("guided")}>
          Je veux être conseillé·e
        </button>
      </div>

      {mode === "choose" && (
        <>
          {Object.entries(byRegion).map(([region, dests]) => (
            <div key={region} style={{ marginBottom: 18 }}>
              <div className="section-label">{region}</div>
              <div className="destination-grid">
                {dests.map(d => (
                  <div
                    key={d.id}
                    className={`dest-card ${selectedDests.includes(d.id) ? "selected" : ""}`}
                    onClick={() => toggleDest(d.id)}
                  >
                    <div className="dest-emoji">{d.emoji}</div>
                    <div className="dest-name">{d.name}</div>
                    <div className="dest-region">{d.description.split(".")[0]}</div>
                    {selectedDests.includes(d.id) && (
                      <div style={{ marginTop: 6, fontSize: 11, color: "var(--caramel)", fontWeight: 600 }}>✓ Sélectionnée</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {selectedDests.length > 0 && (
            <div className="success-box" style={{ marginTop: 8 }}>
              <span className="success-icon">🗺️</span>
              <div className="success-content">
                <div className="success-title">{selectedDests.length} destination{selectedDests.length > 1 ? "s" : ""} sélectionnée{selectedDests.length > 1 ? "s" : ""}</div>
                <div className="success-text">{selectedDests.map(id => data.destinations.find(d => d.id === id)?.name).join(" → ")}</div>
              </div>
            </div>
          )}

          {warnings.map((w, i) => (
            <div className="warning-box" key={i} style={{ marginTop: 8 }}>
              <div className="warning-title">⚠️ Attention itinéraire</div>
              <div className="warning-text">{w}</div>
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
        </>
      )}

      {mode === "guided" && (
        <>
          <p style={{ fontSize: 14, color: "var(--text-light)", marginBottom: 16, lineHeight: 1.5 }}>
            Sélectionnez vos envies — je calculerai une estimation basée sur les destinations correspondantes.
          </p>
          <div className="chips-grid">
            {data.travel_profiles.map(p => (
              <div
                key={p.id}
                className={`chip ${answers.travelProfiles.includes(p.id) ? "selected" : ""}`}
                onClick={() => toggleProfile(p.id)}
              >
                <span>{p.emoji}</span>
                <span>{p.name}</span>
              </div>
            ))}
          </div>

          {answers.travelProfiles.length > 0 && (
            <div className="success-box" style={{ marginTop: 16 }}>
              <span className="success-icon">🎯</span>
              <div className="success-content">
                <div className="success-title">Profil de voyage identifié</div>
                <div className="success-text">
                  {answers.travelProfiles.map(id => data.travel_profiles.find(p => p.id === id)).filter(Boolean).map(p => {
                    const suggestions = p.suggested_destinations.slice(0, 3).map(id => data.destinations.find(d => d.id === id)?.name).filter(Boolean);
                    return `${p.name} : ${suggestions.join(", ")}`;
                  }).join(" · ")}
                </div>
              </div>
            </div>
          )}

          <div className="tips-section">
            {profileTips.map((tip, i) => (
              <div className="tip-box" key={i}>
                <div className="tip-title">💡 {tip.title}</div>
                <div className="tip-text">{tip.text}</div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="nav-buttons">
        <button className="btn-back" onClick={prevStep}>← Retour</button>
        <button className="btn-next" onClick={nextStep} disabled={!canContinue}>
          Continuer →
        </button>
      </div>
    </div>
  );
}
