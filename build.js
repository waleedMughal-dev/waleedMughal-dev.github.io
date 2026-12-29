// Builds the developer page and one page per app. Run: node build.js
// To add an app: add an entry to APPS, put its icon.png in <slug>/, run again.
const fs = require('fs');

const APPS = [
  {
    slug: 'wheellogly',
    name: 'WheelLogly',
    kind: 'Car and bike logbook',
    status: 'Coming soon to Android',
    summary: "Your car or bike's whole life in one app. Most of it works without any adapter. No account and no subscription.",
    tags: ['Fuel', 'Service', 'Reminders', 'Documents', 'Trips', 'OBD2 scan'],
    features: [
      'Several cars and motorcycles, each with its own records',
      'Fuel and charging log, real fuel efficiency and a comparison of petrol pumps',
      'Service history, expenses, total spent and receipt scanning',
      'Reminders by date or distance',
      'Registration, licence and insurance documents, with a reminder before they expire',
      'Trips with distance, time, speed and route on a map',
      'OBD-II scanner: fault codes in plain words, live readings and self-tests (needs an adapter)',
      'PDF vehicle report for a mechanic or buyer',
      'Records stay on your phone, with optional backup to your own Google Drive',
      'English, Arabic, Spanish, Urdu, Hindi, French and Portuguese',
    ],
    note: 'What can be read depends on your car and adapter.',
    shots: ['1-home', '2-fuel-pumps', '4-reminders', '7-faults', '8-live'],
    links: [
      ['Facebook', 'https://www.facebook.com/profile.php?id=61597873426412'],
      ['Privacy policy', 'https://waleedmughal-dev.github.io/wheellogly-privacy/'],
    ],
  },
  {
    slug: 'tapinventory',
    name: 'TapInventory',
    kind: 'Inventory and sales for small shops',
    status: 'In development',
    summary: 'Track stock, sell and manage customer credit from your phone.',
    tags: ['Stock', 'Sales', 'Customer credit'],
    features: ['Keep track of your stock', 'Record sales', 'Manage customer credit'],
    shots: [],
    links: [['Facebook', 'https://www.facebook.com/profile.php?id=61598120311421']],
  },
];

// Client work: no names, links or images.
const WORK = [
  {
    name: 'Logistics and delivery management platform',
    text: 'A production web system for delivery operations: route planning, order management, live fleet tracking on maps, reporting and operational settings, with real-time updates.',
    stack: ['React', 'Vite', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'Leaflet', 'OpenLayers', 'Laravel APIs', 'Laravel Reverb', 'Docker'],
  },
  {
    name: 'AI customer support platform',
    text: 'An omnichannel inbox for customer support, sales and ecommerce, with an embeddable chat widget, live agent sessions, AI replies and links to commerce, ERP and helpdesk systems.',
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Prisma', 'MySQL', 'Redis', 'Tailwind CSS', 'Anthropic API', 'Ollama'],
  },
  {
    name: 'Human resource management system',
    text: 'A web system a company uses to manage its people and day-to-day HR work, behind a secure sign-in.',
    stack: ['React', 'React Router', 'Zustand', 'Radix UI', 'Tailwind CSS', 'Axios', 'Firebase'],
  },
];
const SKILLS = ['React', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'JavaScript', 'Node.js', 'NestJS', 'Laravel', 'PHP', 'MySQL', 'PostgreSQL', 'SQLite', 'Prisma', 'Redis', 'Docker'];
const chips = (list) => `<ul class="tags">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const work = WORK.map((w) => `<section class="card"><h3>${w.name}</h3><p>${w.text}</p>${chips(w.stack)}</section>`).join('');

const CSS = `
:root { --bg:#f3f7f7; --card:#fff; --ink:#0c2d33; --soft:#4d6b70; --line:#dbe7e8; --accent:#0a6c74; }
@media (prefers-color-scheme: dark) { :root { --bg:#081b1f; --card:#0f282d; --ink:#e9f4f4; --soft:#9dbabd; --line:#1d3e44; --accent:#5fc7cf; } }
* { box-sizing: border-box; }
body { margin:0; font-family:system-ui,-apple-system,'Segoe UI',sans-serif; background:var(--bg); color:var(--ink); line-height:1.6; }
.wrap { max-width:920px; margin:0 auto; padding:0 20px; }
header { background:linear-gradient(135deg,#0f7b8a,#0a4f5b); color:#fff; padding:64px 0 56px; }
header h1 { margin:0; font-size:2.4rem; line-height:1.2; }
header p { margin:8px 0 0; font-size:1.1rem; opacity:.9; max-width:560px; }
header a { color:#fff; }
h2 { margin:40px 0 16px; font-size:1.3rem; }
a { color:var(--accent); }
.card h3 { margin:0; }
.card { background:var(--card); border:1px solid var(--line); border-radius:20px; padding:24px; margin-bottom:20px; }
.top { display:flex; gap:16px; align-items:center; }
.top img { width:80px; height:80px; border-radius:18px; flex:none; }
.top h3 { margin:0; font-size:1.35rem; }
.top div p { margin:0; color:var(--soft); }
.badge { display:inline-block; margin-top:4px; padding:2px 10px; border-radius:99px; border:1px solid var(--accent); color:var(--accent); font-size:.8rem; }
.tags { display:flex; flex-wrap:wrap; gap:8px; padding:0; list-style:none; }
.tags li { padding:4px 12px; border-radius:99px; background:var(--bg); border:1px solid var(--line); font-size:.85rem; }
.shots { display:flex; gap:12px; overflow-x:auto; padding-bottom:8px; }
.shots img { width:180px; height:auto; border-radius:14px; border:1px solid var(--line); flex:none; }
.links { display:flex; flex-wrap:wrap; gap:20px; margin-top:16px; font-weight:600; }
.features { columns:2 320px; padding-left:20px; }
.features li { break-inside:avoid; margin-bottom:6px; }
footer { color:var(--soft); font-size:.9rem; padding:24px 0 40px; }
`;

const page = (title, description, header, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<style>${CSS}</style>
</head>
<body>
<header><div class="wrap">${header}</div></header>
<main class="wrap">${body}</main>
<footer class="wrap">© ${new Date().getFullYear()} Waleed Mughal</footer>
</body>
</html>
`;

// base is the path from the page to the site root.
const top = (app, base) => `<div class="top"><img src="${base}${app.slug}/icon.png" alt="${app.name} logo"><div><h3>${app.name}</h3><p>${app.kind}</p><span class="badge">${app.status}</span></div></div>`;
const tags = (app) => `<ul class="tags">${app.tags.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const shots = (app, base) => app.shots.length ? `<div class="shots">${app.shots.map((s) => `<img src="${base}${app.slug}/${s}.png" alt="${app.name} screen" loading="lazy">`).join('')}</div>` : '';
const links = (list) => `<div class="links">${list.map(([text, url]) => `<a href="${url}">${text}</a>`).join('')}</div>`;

fs.writeFileSync('index.html', page(
  'Waleed Mughal: Senior full stack developer',
  'Waleed Mughal, senior full stack developer. Web platforms, mobile apps and APIs.',
  '<h1>Waleed Mughal</h1><p>Senior full stack developer. I build web platforms and mobile apps end to end: interfaces, APIs, databases, real-time features and AI integrations.</p>',
  `<h2>Work as senior developer</h2>${work}<h2>Tech stack</h2><section class="card">${chips(SKILLS)}</section><h2>My apps</h2>${APPS.map((app) => `<section class="card">${top(app, '')}<p>${app.summary}</p>${tags(app)}${shots(app, '')}${links([[`About ${app.name}`, `${app.slug}/`], ...app.links])}</section>`).join('')}`,
));

for (const app of APPS) {
  fs.mkdirSync(app.slug, { recursive: true });
  fs.writeFileSync(`${app.slug}/index.html`, page(
    `${app.name}: ${app.kind}`,
    app.summary,
    `<h1>${app.name}</h1><p>${app.summary}</p><p><a href="../">All apps</a></p>`,
    `<h2>Overview</h2><section class="card">${top(app, '../')}${tags(app)}${shots(app, '../')}${links(app.links)}</section><h2>Features</h2><section class="card"><ul class="features">${app.features.map((f) => `<li>${f}</li>`).join('')}</ul>${app.note ? `<p>${app.note}</p>` : ''}</section>`,
  ));
}
