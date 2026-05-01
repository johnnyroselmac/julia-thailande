const BUDGET_RANGES = {
  b1: { min: 0, max: 2000 },
  b2: { min: 2000, max: 4000 },
  b3: { min: 4000, max: 6000 },
  b4: { min: 6000, max: 9000 },
  b5: { min: 9000, max: 12000 },
  b6: { min: 12000, max: 18000 },
};

export function calculateBudget(answers, data) {
  const { travelers, dates, selectedDestinations, travelProfiles, accommodation, pace, activities, budgetInfo, firstTime, destinationMode } = answers;

  const totalPeople = travelers.adults + travelers.teens + (travelers.children || 0);
  const nights = Math.max((dates.durationDays || 14) - 1, 1);
  const paceMultiplier = data.trip_pace.find(p => p.id === pace)?.activity_multiplier || 1;
  const firstTimeMult = firstTime ? 1.15 : 1;

  // --- ACCOMMODATION ---
  const accomStyle = data.accommodation_styles.find(s => s.id === accommodation);
  const nightlyRate = accomStyle?.price_calc || 55;
  const roomsNeeded = travelers.adults >= 2 ? 1 : 1; // simplify: 1 room for couple
  const accommodationTotal = nightlyRate * nights * roomsNeeded;

  // --- DOMESTIC FLIGHTS ---
  let domesticFlights = 0;
  let domesticFlightDetails = [];
  let routeWarnings = [];

  const dests = destinationMode === "choose" ? selectedDestinations : getGuidedDests(travelProfiles, data);

  if (dests.length >= 2) {
    const hubs = dests.filter(id => data.destinations.find(d => d.id === id)?.domestic_hub);
    const flightLegs = Math.max(dests.length - 1, 0);
    const legCost = data.domestic_flight_cost;
    domesticFlights = flightLegs * legCost * totalPeople;

    domesticFlightDetails = Array.from({ length: flightLegs }, (_, i) => {
      const from = data.destinations.find(d => d.id === dests[i]);
      const to = data.destinations.find(d => d.id === dests[i + 1]);
      return { from: from?.name || "?", to: to?.name || "?", cost: legCost * totalPeople };
    });

    // Check warnings
    data.domestic_routes.warnings.forEach(w => {
      if (dests.includes(w.from) && dests.includes(w.to)) {
        routeWarnings.push(w.message);
      }
    });

    if (dests.length >= 4) {
      routeWarnings.push(`Avec ${dests.length} destinations en ${nights} nuits, le temps de transport sera conséquent. Je vous recommande de prioriser 3-4 étapes pour profiter vraiment de chaque lieu.`);
    }
  }

  // --- INTERNATIONAL FLIGHTS ---
  let intlFlights = 0;
  let intlFlightNote = "";

  if (dates.hasFlights && dates.flightPricePaid) {
    intlFlights = dates.flightPricePaid;
    intlFlightNote = "Prix réel saisi";
  } else {
    const region = dates.departureRegion || "europe";
    const est = data.flight_estimates[region] || data.flight_estimates.default;
    intlFlights = est.low * totalPeople;
    intlFlightNote = `Estimation depuis ${dates.departureCity || "Europe"} · ${est.low}€/pers`;
  }

  // --- ACTIVITIES ---
  let activitiesTotal = 0;
  let activityDetails = [];

  if (activities && activities.length > 0) {
    const selectedActivities = data.activities.filter(a => activities.includes(a.id));
    // Don't apply all activities every day — average usage
    const avgDailyActivity = selectedActivities.reduce((sum, a) => sum + a.daily_cost, 0) * 0.4;
    const adjustedDaily = avgDailyActivity * paceMultiplier;
    activitiesTotal = Math.round(adjustedDaily * nights * totalPeople);

    activityDetails = selectedActivities.map(a => ({
      name: a.name,
      emoji: a.emoji,
      estimatedTotal: Math.round(a.daily_cost * nights * 0.3 * totalPeople * paceMultiplier)
    }));
  }

  // --- ON-GROUND TRANSPORT (non-flight) ---
  const groundTransport = Math.round(12 * nights * totalPeople);

  // --- APPLY FIRST-TIME MULTIPLIER on activities and ground ---
  const adjustedActivities = Math.round(activitiesTotal * firstTimeMult);
  const adjustedGround = Math.round(groundTransport * firstTimeMult);

  // --- TOTALS ---
  const subtotalWithoutFlights = accommodationTotal + domesticFlights + adjustedActivities + adjustedGround;
  const grandTotal = subtotalWithoutFlights + intlFlights;

  const perPerson = Math.round(grandTotal / totalPeople);
  const perAdult = Math.round(grandTotal / Math.max(travelers.adults, 1));

  // --- BUDGET COHERENCE CHECK ---
  const selectedBudget = BUDGET_RANGES[budgetInfo?.total];
  let budgetAlert = null;
  if (selectedBudget) {
    if (grandTotal > selectedBudget.max * 1.15) {
      budgetAlert = {
        type: "over",
        message: `Votre estimation (${formatEur(grandTotal)}) dépasse votre budget déclaré (${formatEur(selectedBudget.max)}). Quelques ajustements sont possibles — je vous en parlerai lors de notre appel.`
      };
    } else if (grandTotal < selectedBudget.min * 0.7) {
      budgetAlert = {
        type: "under",
        message: `Votre estimation est bien dans votre budget. Il reste de la marge pour vous faire plaisir sur certaines étapes ! ✨`
      };
    }
  }

  return {
    accommodation: { total: accommodationTotal, perNight: nightlyRate, nights, style: accomStyle?.name },
    intlFlights: { total: intlFlights, note: intlFlightNote },
    domesticFlights: { total: domesticFlights, details: domesticFlightDetails },
    activities: { total: adjustedActivities, details: activityDetails },
    groundTransport: { total: adjustedGround },
    grandTotal,
    perPerson,
    perAdult,
    totalPeople,
    routeWarnings,
    budgetAlert,
    nights,
    destinations: dests.map(id => data.destinations.find(d => d.id === id)?.name).filter(Boolean),
  };
}

function getGuidedDests(profiles, data) {
  const destSet = new Set();
  profiles.forEach(pid => {
    const profile = data.travel_profiles.find(p => p.id === pid);
    if (profile) {
      profile.suggested_destinations.slice(0, 3).forEach(d => destSet.add(d));
    }
  });
  return Array.from(destSet).slice(0, 5);
}

export function formatEur(amount) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(amount);
}
