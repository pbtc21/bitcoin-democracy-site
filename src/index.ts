import { Hono } from 'hono';

const app = new Hono();

// All 30 cities with their data
const cities = [
  // North America (8)
  { id: 0, name: "Austin", token: "AustinBTC", ticker: "AUSBTC", region: "North America", emoji: "🤠" },
  { id: 1, name: "Las Vegas", token: "LasVegasBTC", ticker: "LVBTC", region: "North America", emoji: "🎰" },
  { id: 2, name: "Los Angeles", token: "LosAngelesBTC", ticker: "LABTC", region: "North America", emoji: "🌴" },
  { id: 3, name: "Mexico City", token: "MexicoCityBTC", ticker: "MEXBTC", region: "North America", emoji: "🇲🇽" },
  { id: 4, name: "Miami", token: "MiamiBTC", ticker: "MIABTC", region: "North America", emoji: "🌊" },
  { id: 5, name: "New York City", token: "NewYorkBTC", ticker: "NYCBTC", region: "North America", emoji: "🗽" },
  { id: 6, name: "San Francisco", token: "SanFranciscoBTC", ticker: "SFBTC", region: "North America", emoji: "🌁" },
  { id: 7, name: "Toronto", token: "TorontoBTC", ticker: "TORBTC", region: "North America", emoji: "🍁" },
  // Europe (8)
  { id: 8, name: "Amsterdam", token: "AmsterdamBTC", ticker: "AMSBTC", region: "Europe", emoji: "🚲" },
  { id: 9, name: "Berlin", token: "BerlinBTC", ticker: "BERBTC", region: "Europe", emoji: "🐻" },
  { id: 10, name: "London", token: "LondonBTC", ticker: "LONBTC", region: "Europe", emoji: "🇬🇧" },
  { id: 11, name: "Lisbon", token: "LisbonBTC", ticker: "LISBTC", region: "Europe", emoji: "🇵🇹" },
  { id: 12, name: "Paris", token: "ParisBTC", ticker: "PARBTC", region: "Europe", emoji: "🗼" },
  { id: 13, name: "Stockholm", token: "StockholmBTC", ticker: "STOBTC", region: "Europe", emoji: "🇸🇪" },
  { id: 14, name: "Tallinn", token: "TallinnBTC", ticker: "TALBTC", region: "Europe", emoji: "🇪🇪" },
  { id: 15, name: "Zurich", token: "ZurichBTC", ticker: "ZURBTC", region: "Europe", emoji: "🏔️" },
  // Oceania (3)
  { id: 16, name: "Auckland", token: "AucklandBTC", ticker: "AUKBTC", region: "Oceania", emoji: "🥝" },
  { id: 17, name: "Melbourne", token: "MelbourneBTC", ticker: "MELBTC", region: "Oceania", emoji: "🦘" },
  { id: 18, name: "Sydney", token: "SydneyBTC", ticker: "SYDBTC", region: "Oceania", emoji: "🏄" },
  // Asia (8)
  { id: 19, name: "Bangalore", token: "BangaloreBTC", ticker: "BANBTC", region: "Asia", emoji: "🇮🇳" },
  { id: 20, name: "Bangkok", token: "BangkokBTC", ticker: "BKKBTC", region: "Asia", emoji: "🇹🇭" },
  { id: 21, name: "Dubai", token: "DubaiBTC", ticker: "DUBBTC", region: "Asia", emoji: "🏙️" },
  { id: 22, name: "Ho Chi Minh", token: "HoChiMinhBTC", ticker: "HCMBTC", region: "Asia", emoji: "🇻🇳" },
  { id: 23, name: "Seoul", token: "SeoulBTC", ticker: "SEBTC", region: "Asia", emoji: "🇰🇷" },
  { id: 24, name: "Singapore", token: "SingaporeBTC", ticker: "SINBTC", region: "Asia", emoji: "🦁" },
  { id: 25, name: "Tel Aviv", token: "TelAvivBTC", ticker: "TLVBTC", region: "Asia", emoji: "🇮🇱" },
  { id: 26, name: "Tokyo", token: "TokyoBTC", ticker: "TOKBTC", region: "Asia", emoji: "🗾" },
  // Africa (3)
  { id: 27, name: "Lagos", token: "LagosBTC", ticker: "LAGBTC", region: "Africa", emoji: "🇳🇬" },
  { id: 28, name: "Cairo", token: "CairoBTC", ticker: "CAIBTC", region: "Africa", emoji: "🏛️" },
  { id: 29, name: "Cape Town", token: "CapeTownBTC", ticker: "CPTBTC", region: "Africa", emoji: "🇿🇦" },
];

const regions = ["All", "North America", "Europe", "Asia", "Oceania", "Africa"];

app.get('/api/cities', (c) => {
  const region = c.req.query('region');
  if (region && region !== 'All') {
    return c.json(cities.filter(city => city.region === region));
  }
  return c.json(cities);
});

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bitcoin Democracy</title>
  <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --btc-orange: #f7931a;
      --btc-gold: #ffd700;
      --dark-bg: #0a0a0f;
      --darker-bg: #050508;
      --card-bg: #12121a;
      --border: #1f1f2e;
      --text: #e4e4e7;
      --text-dim: #71717a;
      --accent-blue: #3b82f6;
      --accent-green: #22c55e;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Inter', -apple-system, sans-serif;
      background: var(--dark-bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* Animated grid background */
    .bg-grid {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
      background-image:
        linear-gradient(rgba(247, 147, 26, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(247, 147, 26, 0.03) 1px, transparent 1px);
      background-size: 50px 50px;
    }

    .bg-glow {
      position: fixed;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      z-index: -1;
      background: radial-gradient(ellipse at 30% 20%, rgba(247, 147, 26, 0.08) 0%, transparent 50%),
                  radial-gradient(ellipse at 70% 80%, rgba(59, 130, 246, 0.05) 0%, transparent 50%);
      animation: slowPulse 15s ease-in-out infinite;
    }

    @keyframes slowPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.7; }
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    /* Header */
    header {
      text-align: center;
      padding: 4rem 0 3rem;
    }

    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .btc-icon {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--btc-orange), var(--btc-gold));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      font-weight: bold;
      color: #000;
      box-shadow: 0 0 40px rgba(247, 147, 26, 0.4);
      animation: pulse 3s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 40px rgba(247, 147, 26, 0.4); }
      50% { box-shadow: 0 0 60px rgba(247, 147, 26, 0.6); }
    }

    h1 {
      font-family: 'Space Mono', monospace;
      font-size: 3rem;
      font-weight: 700;
      background: linear-gradient(135deg, var(--btc-orange), var(--btc-gold), var(--text));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.02em;
    }

    .tagline {
      font-size: 1.25rem;
      color: var(--text-dim);
      margin-top: 1rem;
      font-weight: 500;
    }

    .tagline span {
      color: var(--btc-orange);
    }

    /* Stats */
    .stats {
      display: flex;
      justify-content: center;
      gap: 3rem;
      margin: 2rem 0;
      flex-wrap: wrap;
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      font-family: 'Space Mono', monospace;
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--btc-orange);
    }

    .stat-label {
      font-size: 0.875rem;
      color: var(--text-dim);
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }

    /* How it works */
    .how-it-works {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 2rem;
      margin: 3rem 0;
    }

    .how-it-works h2 {
      font-family: 'Space Mono', monospace;
      font-size: 1.5rem;
      margin-bottom: 1.5rem;
      color: var(--btc-gold);
    }

    .steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
    }

    .step {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .step-num {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, var(--btc-orange), var(--btc-gold));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Space Mono', monospace;
      font-weight: 700;
      color: #000;
      flex-shrink: 0;
    }

    .step-content h3 {
      font-size: 1rem;
      margin-bottom: 0.25rem;
    }

    .step-content p {
      font-size: 0.875rem;
      color: var(--text-dim);
    }

    /* Region filter */
    .filters {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin: 2rem 0;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.5rem 1rem;
      font-family: 'Space Mono', monospace;
      font-size: 0.875rem;
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text-dim);
      cursor: pointer;
      transition: all 0.2s;
    }

    .filter-btn:hover {
      border-color: var(--btc-orange);
      color: var(--text);
    }

    .filter-btn.active {
      background: linear-gradient(135deg, var(--btc-orange), var(--btc-gold));
      border-color: transparent;
      color: #000;
      font-weight: 700;
    }

    /* Cities grid */
    .cities-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
      margin: 2rem 0;
    }

    .city-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.25rem;
      transition: all 0.3s;
      cursor: pointer;
    }

    .city-card:hover {
      border-color: var(--btc-orange);
      transform: translateY(-2px);
      box-shadow: 0 10px 40px rgba(247, 147, 26, 0.1);
    }

    .city-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }

    .city-emoji {
      font-size: 1.5rem;
    }

    .city-name {
      font-weight: 600;
      font-size: 1.1rem;
    }

    .city-region {
      font-size: 0.75rem;
      color: var(--text-dim);
      background: var(--darker-bg);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      margin-left: auto;
    }

    .city-token {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border);
    }

    .token-name {
      font-family: 'Space Mono', monospace;
      font-size: 0.875rem;
      color: var(--btc-orange);
    }

    .token-ticker {
      font-family: 'Space Mono', monospace;
      font-size: 0.75rem;
      color: var(--text-dim);
      background: rgba(247, 147, 26, 0.1);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }

    /* Footer */
    footer {
      text-align: center;
      padding: 3rem 0;
      border-top: 1px solid var(--border);
      margin-top: 3rem;
    }

    footer p {
      color: var(--text-dim);
      font-size: 0.875rem;
    }

    footer a {
      color: var(--btc-orange);
      text-decoration: none;
    }

    footer a:hover {
      text-decoration: underline;
    }

    .powered-by {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 1rem;
      font-size: 0.75rem;
      color: var(--text-dim);
    }

    .powered-by img {
      height: 16px;
    }

    @media (max-width: 600px) {
      h1 { font-size: 2rem; }
      .tagline { font-size: 1rem; }
      .stats { gap: 1.5rem; }
      .stat-value { font-size: 1.75rem; }
      .container { padding: 1rem; }
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="bg-glow"></div>

  <div class="container">
    <header>
      <div class="logo">
        <div class="btc-icon">B</div>
      </div>
      <h1>BITCOIN DEMOCRACY</h1>
      <p class="tagline">Deposit sBTC. <span>Vote with Bitcoin.</span> Build your city.</p>

      <div class="stats">
        <div class="stat">
          <div class="stat-value">30</div>
          <div class="stat-label">City-States</div>
        </div>
        <div class="stat">
          <div class="stat-value">5</div>
          <div class="stat-label">Regions</div>
        </div>
        <div class="stat">
          <div class="stat-value">3/5</div>
          <div class="stat-label">Multisig</div>
        </div>
      </div>
    </header>

    <section class="how-it-works">
      <h2>// HOW IT WORKS</h2>
      <div class="steps">
        <div class="step">
          <div class="step-num">1</div>
          <div class="step-content">
            <h3>Deposit sBTC</h3>
            <p>Lock Bitcoin into a city treasury</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">2</div>
          <div class="step-content">
            <h3>Receive CityBTC</h3>
            <p>Get governance tokens 1:1</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">3</div>
          <div class="step-content">
            <h3>Delegate Power</h3>
            <p>Vote for council candidates</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">4</div>
          <div class="step-content">
            <h3>Govern Together</h3>
            <p>3-of-5 council controls treasury</p>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="filters" id="filters"></div>
      <div class="cities-grid" id="citiesGrid"></div>
    </section>

    <footer>
      <p>Built on <a href="https://www.stacks.co" target="_blank">Stacks</a> with <a href="https://www.stacks.co/sbtc" target="_blank">sBTC</a></p>
      <div class="powered-by">
        Plutocratic governance for the Bitcoin age
      </div>
    </footer>
  </div>

  <script>
    const cities = ${JSON.stringify(cities)};
    const regions = ${JSON.stringify(regions)};
    let activeRegion = 'All';

    function renderFilters() {
      const container = document.getElementById('filters');
      container.innerHTML = regions.map(region =>
        \`<button class="filter-btn \${region === activeRegion ? 'active' : ''}" onclick="filterRegion('\${region}')">\${region}</button>\`
      ).join('');
    }

    function renderCities() {
      const container = document.getElementById('citiesGrid');
      const filtered = activeRegion === 'All'
        ? cities
        : cities.filter(c => c.region === activeRegion);

      container.innerHTML = filtered.map(city => \`
        <div class="city-card">
          <div class="city-header">
            <span class="city-emoji">\${city.emoji}</span>
            <span class="city-name">\${city.name}</span>
            <span class="city-region">\${city.region}</span>
          </div>
          <div class="city-token">
            <span class="token-name">\${city.token}</span>
            <span class="token-ticker">\${city.ticker}</span>
          </div>
        </div>
      \`).join('');
    }

    function filterRegion(region) {
      activeRegion = region;
      renderFilters();
      renderCities();
    }

    // Initial render
    renderFilters();
    renderCities();
  </script>
</body>
</html>`);
});

export default app;
