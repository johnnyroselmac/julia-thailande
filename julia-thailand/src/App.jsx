import { useState } from "react";
import data from "./data/content.json";
import Step1Experience from "./steps/Step1Experience";
import Step2Travelers from "./steps/Step2Travelers";
import Step3Dates from "./steps/Step3Dates";
import Step4Destinations from "./steps/Step4Destinations";
import Step5Accommodation from "./steps/Step5Accommodation";
import Step6Pace from "./steps/Step6Pace";
import Step7Activities from "./steps/Step7Activities";
import Step8Budget from "./steps/Step8Budget";
import Step9Contact from "./steps/Step9Contact";
import ResultPage from "./steps/ResultPage";
import "./App.css";

const TOTAL_STEPS = 9;

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    firstTime: null,
    travelers: { adults: 2, teens: 0, children: 0 },
    dates: { arrivalEarliest: "", returnLatest: "", durationDays: 14, season: null, hasFlights: false, flightPricePaid: 0, departureCity: "", departureRegion: "europe" },
    destinationMode: null,
    selectedDestinations: [],
    travelProfiles: [],
    accommodation: null,
    pace: null,
    activities: [],
    budgetInfo: { total: null, includesFlights: true },
    contact: { email: "", whatsapp: "", wantsOrganization: null }
  });
  const [showResult, setShowResult] = useState(false);

  const updateAnswers = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS) setCurrentStep(s => s + 1);
    else setShowResult(true);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(s => s - 1);
  };

  const goToResult = () => setShowResult(true);

  if (showResult) {
    return <ResultPage answers={answers} data={data} onBack={() => setShowResult(false)} />;
  }

  const stepProps = { answers, updateAnswers, nextStep, prevStep, data };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-name">Julia Thaïlande</div>
          <div className="brand-sub">Voyage sur mesure · Depuis Bangkok</div>
        </div>
      </header>

      <div className="progress-bar-container">
        <div className="progress-steps">
          {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map(step => (
            <div
              key={step}
              className={`progress-step ${step < currentStep ? "done" : step === currentStep ? "active" : ""}`}
            >
              {step < currentStep ? "✓" : step}
            </div>
          ))}
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${((currentStep - 1) / (TOTAL_STEPS - 1)) * 100}%` }} />
        </div>
      </div>

      <main className="step-container">
        {currentStep === 1 && <Step1Experience {...stepProps} />}
        {currentStep === 2 && <Step2Travelers {...stepProps} />}
        {currentStep === 3 && <Step3Dates {...stepProps} />}
        {currentStep === 4 && <Step4Destinations {...stepProps} />}
        {currentStep === 5 && <Step5Accommodation {...stepProps} />}
        {currentStep === 6 && <Step6Pace {...stepProps} />}
        {currentStep === 7 && <Step7Activities {...stepProps} />}
        {currentStep === 8 && <Step8Budget {...stepProps} />}
        {currentStep === 9 && <Step9Contact {...stepProps} goToResult={goToResult} />}
      </main>
    </div>
  );
}
