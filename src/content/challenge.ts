import { contact } from "./content";

// Offer details imported from the challenge page supplied by the owner.
export const challenge = {
  price: 99,
  months: 3,
  period: "4. Januar – 31. März 2027",
  kickoff: "Sa, 2. Januar 2027 · 19 Uhr",
  image: "/images/michel-work-training.jpg",
};

export const challengeGoals = [
  { id: "fatloss", title: "Körperfett reduzieren", food: "Persönlicher Kalorienrechner mit alltagstauglichem Defizit und klarem Protein-Anker — ohne Verbotsliste." },
  { id: "strength", title: "Kraft & Muskulatur", food: "Kalorien- und Protein-Ziel für Aufbau, Regeneration und Trainingsleistung." },
  { id: "energy", title: "Energie & Routine", food: "Einfache Wochenstruktur und verlässliche Ernährungsroutinen — auch an vollen Tagen." },
] as const;
export const challengePlaces = [
  { id: "gym", title: "Studio", setup: "im Fitnessstudio" },
  { id: "home", title: "Zuhause", setup: "zuhause mit Minimal-Equipment" },
  { id: "hybrid", title: "Flexibel", setup: "kombiniert im Studio und zuhause" },
] as const;
export type ChallengeGoal = (typeof challengeGoals)[number]["id"];
export type ChallengePlace = (typeof challengePlaces)[number]["id"];
export type ChallengeFrequency = 2 | 3 | 4;

export function challengeBlueprint(goal: ChallengeGoal, frequency: ChallengeFrequency, place: ChallengePlace) {
  const focus = challengeGoals.find((item) => item.id === goal) ?? challengeGoals[0];
  const location = challengePlaces.find((item) => item.id === place) ?? challengePlaces[0];
  const sessions = frequency * 13;
  const training = frequency === 4 ? "Ober-/Unterkörper-Split" : frequency === 3 ? "Ganzkörper / Wechselplan" : "Ganzkörper";
  return {
    title: `${focus.title} · ${frequency}×/Woche · ${location.title}`,
    food: focus.food,
    sessions,
    training: `${frequency}× 45 Min. ${training} ${location.setup} — ${sessions} geplante Einheiten über 90 Tage.`,
    href: contact.wa(`Hallo Michél, mein persönlicher 90-Tage-Blueprint steht (${challenge.price} €/Monat · ${challenge.period}): Ziel: ${focus.title} | Frequenz: ${frequency}×/Woche (${sessions} Einheiten) | Ort: ${location.title}. Ich möchte starten!`),
  };
}

export const challengeRegistration = contact.wa(`Hallo Michél, ich möchte bei der 90-Tage-Challenge (${challenge.period} · ${challenge.price} €/Monat über ${challenge.months} Monate) dabei sein.`);

export const challengeIncluded = [
  { title: "Kalorienrechner", text: "Dein realistischer Startwert passend zu Ziel und Alltag — über die 90 Tage anhand echter Trends feinjustiert." },
  { title: "Persönlicher Trainingsplan", text: "Abgestimmt auf dein Level, deine Zeit (2–4×/Woche) und deinen Trainingsort — Studio, Zuhause oder kombiniert." },
  { title: "WhatsApp-Gruppenberatung", text: "Austausch bei Fragen, Technik-Checks oder engen Wochen — damit alle verbunden bleiben und motiviert dranbleiben." },
  { title: "Zooms & Vorlagen", text: "Kick-off, wöchentliche Samstags-Zooms, eigene Sportgruppe, PDF- und Excel-Vorlagen sowie Tag-90-Auswertung." },
];
export const challengeChecks = [
  { title: "Training", text: "Geplante und absolvierte Einheiten sowie eine kurze Notiz zur Leistung." },
  { title: "Ernährung", text: "Eine selbst gewählte Routine, z. B. Mahlzeiten vorbereiten oder eine Proteinquelle einplanen." },
  { title: "Bewegung", text: "Bewegungsfokus sowie Schlaf oder Energie kurz einschätzen." },
  { title: "Nächster Schritt", text: "Eine konkrete Sache benennen, die die nächste Woche leichter macht." },
];
export const challengeRules = [
  "Fortschritt wird am eigenen Ausgangspunkt gemessen.",
  "Wir sprechen respektvoll über Körper, Essen und Gesundheit.",
  "Persönliche Gesundheitsdaten werden nur mit Einverständnis geteilt.",
  "Ein verpasster Tag ist eine Unterbrechung, kein Abbruch.",
  "Eine eigene Sportgruppe exklusiv für die 90-Tage-Challenge.",
  "Bei Supplementierung werden ausschließlich Produkte von LifePlus besprochen.",
  "Bereitgestellte Tabellen, PDFs, Excel-Dateien und Trainingspläne sind für den persönlichen Gebrauch — ohne Weitergabe an Dritte.",
];
export const challengeFaqs = [
  { q: "Wann genau läuft die Challenge?", a: "Vom 4. Januar bis einschließlich 31. März 2027. Der Kick-off-Zoom findet am Samstag, 2. Januar 2027 um 19 Uhr statt. Danach treffen wir uns jeden Samstag um 19 Uhr bis zum Abschluss am 31. März." },
  { q: "Wie funktioniert die Investition von 99 €/Monat?", a: "99 € pro Monat über die drei Challenge-Monate Januar, Februar und März — insgesamt 297 €. Inklusive aller Zooms, Trainings- und Ernährungsbaukästen, eigener Sportgruppe sowie PDF- und Excel-Vorlagen. Anmeldung und Zahlungsdetails klärst du direkt mit Michél." },
  { q: "Muss ich zwingend Kalorien zählen?", a: "Nein. Im Vorbereitungszoom klären wir individuell, ob Kalorientracking oder strukturierte Portionsgrößen und Routinen besser zu deinem Ziel und Alltag passen." },
  { q: "Wie oft pro Woche wird trainiert?", a: "Zwei Einheiten sind ein starker Mindeststandard, drei das empfohlene Ziel für die meisten Teilnehmenden. Vier Einheiten bleiben eine Option für Erfahrene — kein Muss." },
  { q: "Werden Gewicht, Maße oder Fotos in der Gruppe geteilt?", a: "Nein. Gewicht, Fotos und Umfänge sind freiwillig und bleiben privat. Es gibt keine Ranglisten und keinen Körpervergleich in der Gruppe." },
  { q: "Wichtiger Hinweis zu Beschwerden & individueller Begleitung", a: "Gruppen-Zooms ersetzen keine medizinische Untersuchung — neue oder schmerzhafte Beschwerden müssen abgeklärt werden. Für Jugendliche, Schwangerschaft, Essstörungen oder relevante Erkrankungen braucht es individuelle fachliche Begleitung statt pauschaler Challenge-Vorgaben." },
];