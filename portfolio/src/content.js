export const locales = ['en', 'sl', 'de']

// the stars of the constellation. colour follows where the code runs
export const technologies = [
  { name: 'C++', side: 'server' },
  { name: 'PHP', side: 'server' },
  { name: 'Laravel', side: 'server' },
  { name: 'SQL', side: 'server' },
  { name: 'TypeScript', side: 'browser' },
  { name: 'JavaScript', side: 'browser' },
  { name: 'React', side: 'browser' },
]

export const text = {
  en: {
    intro: 'Second-year computer science student at FERI in Maribor. C++ is my strongest language. For the web I use TypeScript with React, and Laravel with PHP and SQL.',
    looking: 'Looking for student work: remote anywhere in Slovenia, hybrid, or on site in Maribor.',
    spoken: 'I speak Slovenian, English and German (C1).',
    cpp: 'C++',
    fullstack: 'Laravel API and React',
    browser: 'Runs in the browser',
    server: 'Runs on the server',
    client: 'Runs in the browser',
    motion: 'Motion',
    showAll: 'Show all',
    live: 'Open',
    source: 'Code',
    write: 'Write to me',
  },
  sl: {
    intro: 'Študent 2. letnika računalništva na FERI v Mariboru. Najmočnejši sem v C++. Za splet uporabljam TypeScript z Reactom ter Laravel s PHP in SQL.',
    looking: 'Iščem študentsko delo: na daljavo kjerkoli v Sloveniji, hibridno ali v Mariboru.',
    spoken: 'Govorim slovensko, angleško in nemško (C1).',
    cpp: 'C++',
    fullstack: 'Laravel API in React',
    browser: 'Teče v brskalniku',
    server: 'Teče na strežniku',
    client: 'Teče v brskalniku',
    motion: 'Animacija',
    showAll: 'Pokaži vse',
    live: 'Odpri',
    source: 'Koda',
    write: 'Piši mi',
  },
  de: {
    intro: 'Informatikstudent im zweiten Jahr an der FERI in Maribor. Am stärksten bin ich in C++. Fürs Web nutze ich TypeScript mit React sowie Laravel mit PHP und SQL.',
    looking: 'Ich suche Studentenarbeit: remote in ganz Slowenien, hybrid oder vor Ort in Maribor.',
    spoken: 'Ich spreche Slowenisch, Englisch und Deutsch (C1).',
    cpp: 'C++',
    fullstack: 'Laravel-API und React',
    browser: 'Läuft im Browser',
    server: 'Läuft auf dem Server',
    client: 'Läuft im Browser',
    motion: 'Bewegung',
    showAll: 'Alle zeigen',
    live: 'Öffnen',
    source: 'Code',
    write: 'Schreib mir',
  },
}

const repo = name => `https://github.com/jelenProgramming/${name}`

// shared stack shown once per group header
export const groups = [
  { id: 'cpp', stack: ['C++', 'TypeScript'] },
  { id: 'fullstack', stack: ['PHP', 'Laravel', 'SQL', 'JavaScript', 'React'] },
  { id: 'browser', stack: ['JavaScript', 'React'] },
]

export const projects = [
  {
    id: 'station', name: { en: 'Sensor station', sl: 'Senzorna postaja', de: 'Sensorstation' }, group: 'cpp',
    uses: ['C++', 'TypeScript'],
    notes: [],
    extra: 'Server-Sent Events',
    url: '', source: repo('sensor-station'),
    desc: {
      en: 'Devices send readings over TCP in an 11-byte binary frame checked with CRC-16. The server keeps the last 120 values per sensor and pushes them to charts in the browser over Server-Sent Events.',
      sl: 'Naprave pošiljajo meritve prek TCP v 11-bajtnem binarnem okvirju, preverjenem s CRC-16. Strežnik hrani zadnjih 120 vrednosti na senzor in jih prek Server-Sent Events pošilja na grafe v brskalniku.',
      de: 'Geräte senden Messwerte über TCP in einem 11-Byte-Binärrahmen mit CRC-16-Prüfung. Der Server hält die letzten 120 Werte pro Sensor und schickt sie per Server-Sent Events an Diagramme im Browser.',
    },
  },
  {
    id: 'jobtrack', name: { en: 'Job tracker', sl: 'Sledilnik prijav', de: 'Bewerbungs-Tracker' }, group: 'fullstack',
    uses: ['PHP', 'Laravel', 'SQL', 'JavaScript', 'React'],
    notes: [],
    extra: 'Sanctum, Pest',
    url: 'https://job-tracker-web-fawn.vercel.app', source: repo('job-tracker'),
    desc: {
      en: 'Tracks job applications from wishlist to offer and writes every status change into a timeline. A Pest test logs in as a second user and expects 403 on every endpoint.',
      sl: 'Spremlja prijave na delo od želja do ponudbe, vsaka sprememba statusa gre v časovnico. Pest test se prijavi kot drug uporabnik in na vsakem endpointu pričakuje 403.',
      de: 'Verfolgt Bewerbungen von der Wunschliste bis zum Angebot, jeder Statuswechsel landet in einer Timeline. Ein Pest-Test meldet sich als zweiter Nutzer an und erwartet bei jedem Endpoint 403.',
    },
  },
  {
    id: 'invoicer', name: { en: 'Invoices', sl: 'Računi', de: 'Rechnungen' }, group: 'fullstack',
    uses: ['PHP', 'Laravel', 'SQL', 'JavaScript', 'React'],
    notes: [],
    extra: 'dompdf',
    url: 'https://invoicer-web-five.vercel.app', source: repo('invoicer-api'),
    desc: {
      en: 'Clients, invoices and line items, rendered to PDF on the server. Totals are computed from the line items and never stored, so they cannot drift.',
      sl: 'Stranke, računi in postavke, PDF se izriše na strežniku. Vsote se računajo iz postavk in se ne shranjujejo, zato se ne morejo razhajati.',
      de: 'Kunden, Rechnungen und Positionen, das PDF entsteht auf dem Server. Summen werden aus den Positionen berechnet und nie gespeichert, also können sie nicht abweichen.',
    },
  },
  {
    id: 'shortify', name: { en: 'Link shortener', sl: 'Krajšalnik povezav', de: 'Link-Kürzer' }, group: 'fullstack',
    uses: ['PHP', 'Laravel', 'SQL', 'JavaScript', 'React'],
    notes: [],
    extra: '',
    url: 'https://linkshort-web-six.vercel.app', source: repo('link-shortener'),
    desc: {
      en: 'URL shortener with daily click counts and referrers. An IP loses its last octet before it is saved, and clicks are deleted after 90 days.',
      sl: 'Krajšalnik povezav z dnevnim številom klikov in referrerji. IP izgubi zadnji oktet, preden se shrani, kliki se po 90 dneh pobrišejo.',
      de: 'URL-Kürzer mit Klicks pro Tag und Referrern. Eine IP verliert vor dem Speichern das letzte Oktett, Klicks werden nach 90 Tagen gelöscht.',
    },
  },
  {
    id: 'sql', name: { en: 'SQL practice', sl: 'Vaje iz SQL', de: 'SQL-Übungen' }, group: 'browser',
    uses: ['SQL', 'TypeScript', 'React'],
    notes: [
      { name: 'SQL', side: 'browser' },
      { name: 'TypeScript', side: 'browser' },
    ],
    extra: 'SQLite in WebAssembly, Vitest',
    url: 'https://sql-playground-weld.vercel.app', source: repo('sql-playground'),
    desc: {
      en: 'Write SQL against a database that lives in the browser. Answers are checked by comparing result sets, so any query that returns the right rows passes.',
      sl: 'Pišeš SQL nad bazo, ki živi v brskalniku. Odgovor se preveri s primerjavo rezultatov, zato šteje vsaka poizvedba, ki vrne prave vrstice.',
      de: 'SQL gegen eine Datenbank im Browser schreiben. Geprüft wird das Ergebnis, also zählt jede Abfrage, die die richtigen Zeilen liefert.',
    },
  },
  {
    id: 'courses', name: { en: 'CS courses', sl: 'Snov računalništva', de: 'Informatik-Kurse' }, group: 'browser',
    uses: ['JavaScript', 'React'],
    notes: [],
    extra: 'KaTeX',
    url: 'https://cs-courses.vercel.app', source: '',
    desc: {
      en: 'Algorithms, data structures and maths with 52 visualisers you can step through. A PDF never shows what an algorithm actually does.',
      sl: 'Algoritmi, podatkovne strukture in matematika z 52 vizualizacijami, skozi katere greš korak za korakom. PDF ti nikoli ne pokaže, kaj algoritem dejansko dela.',
      de: 'Algorithmen, Datenstrukturen und Mathe mit 52 Visualisierungen zum Durchsteppen. Ein PDF zeigt nie, was ein Algorithmus wirklich tut.',
    },
  },
  {
    id: 'verbs', name: { en: 'German verbs', sl: 'Nemški glagoli', de: 'Deutsche Verben' }, group: 'browser',
    uses: ['JavaScript', 'React'],
    notes: [],
    extra: '',
    url: 'https://deutsch-trainer-orcin.vercel.app', source: repo('deutsch-trainer'),
    desc: {
      en: 'German verb drill with a five-box Leitner system, aimed at haben or sein in the Perfekt and separable prefixes, where learners slip most.',
      sl: 'Vaje nemških glagolov s Leitnerjevim sistemom petih predalov, usmerjene v haben ali sein v Perfektu in ločljive predpone, kjer se največ zatika.',
      de: 'Verbtraining mit fünf Leitner-Fächern, gezielt auf haben oder sein im Perfekt und trennbare Präfixe, wo es am meisten hakt.',
    },
  },
  {
    id: 'devcard', name: { en: 'GitHub card', sl: 'GitHub kartica', de: 'GitHub-Karte' }, group: 'browser',
    uses: ['JavaScript', 'React'],
    notes: [],
    extra: 'GitHub API',
    url: 'https://github-dev-card-generator-gamma.vercel.app', source: repo('github-dev-card-generator'),
    desc: {
      en: 'Look up any GitHub account. The language mix is weighted by bytes, not by repo count, and the card exports as PNG.',
      sl: 'Poišče katerikoli GitHub račun. Delež jezikov je utežen z bajti, ne s številom repozitorijev, kartica se izvozi kot PNG.',
      de: 'Schlägt jedes GitHub-Konto nach. Sprachanteile zählen Bytes statt Repos, die Karte lässt sich als PNG exportieren.',
    },
  },
  {
    id: 'weather', name: { en: 'Weather', sl: 'Vreme', de: 'Wetter' }, group: 'browser',
    uses: ['JavaScript', 'React'],
    notes: [],
    extra: '',
    url: 'https://weather-app-jelen.vercel.app', source: repo('weather-app'),
    desc: {
      en: 'Forecast averaged across several weather models, because a single model is often confidently wrong.',
      sl: 'Napoved, povprečena čez več vremenskih modelov, ker se en sam model pogosto samozavestno zmoti.',
      de: 'Vorhersage als Mittel mehrerer Wettermodelle, weil ein einzelnes oft selbstbewusst danebenliegt.',
    },
  },
]
