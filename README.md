# ⚽ FIFA World Cup 2026 API — Free Open-Source REST API

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-lightgrey?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-green?logo=mongodb)](https://www.mongodb.com/)
[![Swagger](https://img.shields.io/badge/Swagger-OpenAPI%203.0-orange?logo=swagger)](https://swagger.io/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/rezarahiminia/worldcup2026/pulls)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://vercel.com)

> 🏆 **The first-ever 48-team FIFA World Cup** — A free, open-source REST API delivering live scores, 104 matches, 16 stadiums, 12 groups, and real-time tournament data. **No API key required for read access.**

A comprehensive REST API for the **2026 FIFA World Cup**, hosted across **United States 🇺🇸, Mexico 🇲🇽 & Canada 🇨🇦**. Provides teams, groups, matches, stadiums, live scores, and group standings — built for developers creating World Cup apps, dashboards, widgets, bots, and data visualizations.

---

## ✨ Features

| | Feature |
|---|---|
| 💰 | **100% Free** — no payment, no credit card, no API key |
| 🔓 | **Open Source** — full source code, fork and self-host |
| 🔴 | **Live Scores** — real-time match updates during the tournament |
| 📊 | **Complete Data** — 48 teams, 12 groups, 104 matches, 16 stadiums |
| 🌍 | **Bilingual** — English & Persian (Farsi) team/stadium names |
| 📖 | **Swagger Docs** — interactive try-it-out API documentation |
| ⚡ | **Fast** — Express.js + MongoDB + compression + caching |
| 🔗 | **REST + JSON** — standard REST API, works with any language |
| 🚀 | **Vercel-Ready** — deploy to Vercel with zero configuration |

---

## ⚡ Quick Start

```bash
# Get all matches
curl https://worldcup26.ir/get/games

# Get group standings
curl https://worldcup26.ir/get/groups

# Get all 48 teams
curl https://worldcup26.ir/get/teams

# Get all 16 stadiums
curl https://worldcup26.ir/get/stadiums
```

> 📖 **Interactive Docs:** [worldcup26.ir/api-docs](https://worldcup26.ir/api-docs/)

---

## 📅 Tournament Info

| Detail | Value |
|---|---|
| **Tournament** | FIFA World Cup 2026™ |
| **Host Countries** | 🇺🇸 United States, 🇲🇽 Mexico, 🇨🇦 Canada |
| **Teams** | 48 (expanded from 32) |
| **Groups** | 12 (A through L) |
| **Total Matches** | 104 (72 group stage + 32 knockout) |
| **Opening Match** | June 11, 2026 — Estadio Azteca, Mexico City 🇲🇽 |
| **Round of 32** | June 28, 2026 |
| **Final** | July 19, 2026 — MetLife Stadium, East Rutherford 🇺🇸 |

---

## 🏆 Groups

| A | B | C | D |
|---|---|---|---|
| 🇲🇽 Mexico | 🇨🇦 Canada | 🇧🇷 Brazil | 🇺🇸 USA |
| 🇿🇦 South Africa | 🇨🇭 Switzerland | 🇲🇦 Morocco | 🇵🇾 Paraguay |
| 🇰🇷 South Korea | 🇶🇦 Qatar | 🇭🇹 Haiti | 🇦🇺 Australia |
| 🇨🇿 Czech Republic | 🇧🇦 Bosnia & Herzegovina | 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland | 🇹🇷 Türkiye |

| E | F | G | H |
|---|---|---|---|
| 🇩🇪 Germany | 🇳🇱 Netherlands | 🇧🇪 Belgium | 🇪🇸 Spain |
| 🇨🇼 Curaçao | 🇯🇵 Japan | 🇪🇬 Egypt | 🇨🇻 Cape Verde |
| 🇨🇮 Ivory Coast | 🇹🇳 Tunisia | 🇮🇷 Iran | 🇸🇦 Saudi Arabia |
| 🇪🇨 Ecuador | 🇸🇪 Sweden | 🇳🇿 New Zealand | 🇺🇾 Uruguay |

| I | J | K | L |
|---|---|---|---|
| 🇫🇷 France | 🇦🇷 Argentina | 🇵🇹 Portugal | 🏴󠁧󠁢󠁥󠁮󠁧󠁿 England |
| 🇸🇳 Senegal | 🇩🇿 Algeria | 🇨🇴 Colombia | 🇭🇷 Croatia |
| 🇳🇴 Norway | 🇦🇹 Austria | 🇺🇿 Uzbekistan | 🇬🇭 Ghana |
| 🇮🇶 Iraq | 🇯🇴 Jordan | 🇨🇩 Congo DR | 🇵🇦 Panama |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | Runtime environment |
| [Express.js](https://expressjs.com/) | Web framework |
| [MongoDB](https://www.mongodb.com/) | Database |
| [Mongoose](https://mongoosejs.com/) | MongoDB ODM |
| [JWT](https://jwt.io/) | Authentication |
| [Swagger/OpenAPI 3.0](https://swagger.io/) | API Documentation |
| [Helmet](https://helmetjs.github.io/) | Security headers |
| [express-rate-limit](https://www.npmjs.com/package/express-rate-limit) | Rate limiting |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **MongoDB** ≥ 6.x (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **npm** or yarn

### Local Setup

```bash
# Clone the repo
git clone https://github.com/rezarahiminia/worldcup2026.git
cd worldcup2026

# Install dependencies
npm install

# Create environment file
cp .env.example .env.development
# Edit .env.development with your MongoDB URL and secrets

# Start dev server
npm run dev
```

### Environment Variables

Create a `.env.development` or `.env.production` file:

```env
NODE_ENV=development
PORT=3050
MONGODB_URL=mongodb://localhost:27017/worldcup2026
JWT_SECRET=your_jwt_secret_key
SECRET=your_secret_key
ACCESSCODEDEV=your_admin_access_code
ENABLE_SWAGGER=true
RATE_LIMIT_WINDOW=60000
RATE_LIMIT_MAX=500
CORS_ORIGINS=*
```

### NPM Scripts

| Script | Description |
|---|---|
| `npm start` | Start server |
| `npm run dev` | Development mode with hot-reload |
| `npm run prod` | Production mode |
| `npm run import:all` | Import all data (groups → teams → stadiums → matches) |

---

## ☁️ Deploy to Vercel

This project is configured for one-click Vercel deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rezarahiminia/worldcup2026)

1. Click the button above or connect your repo on [vercel.com](https://vercel.com)
2. In **Settings → Environment Variables**, add:

| Key | Description |
|---|---|
| `NODE_ENV` | `production` |
| `MONGODB_URL` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Strong random string for JWT signing |
| `SECRET` | Strong random string for app secrets |
| `ACCESSCODEDEV` | Admin access code for write endpoints |

3. Deploy — the build is automatic.

> **Note:** Swagger UI is disabled in production on Vercel to reduce cold start overhead. Use it locally via `ENABLE_SWAGGER=true`.

---

## 📥 Data Import

Import data **before** using the API. Scripts populate MongoDB from included CSV files.

```bash
# Import everything at once
npm run import:all

# Or step by step (order matters):
npm run import:groups     # 1. 12 Groups
npm run import:teams       # 2. 48 Teams
npm run import:stadiums    # 3. 16 Stadiums
npm run import:matches     # 4. 104 Matches
```

| File | Records | Description |
|---|---|---|
| `worldcup2026.groups.csv` | 12 | Group definitions (A–L) |
| `worldcup2026.teams.csv` | 48 | All qualified national teams |
| `worldcup2026.stadia.csv` | 16 | Host stadiums across 3 countries |
| `worldcup2026.games.csv` | 104 | All tournament matches |

---

## 📖 API Reference

### 🔓 Public Endpoints (No Auth Required)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/get/games` | All 104 matches with team names |
| `GET` | `/get/game/:id` | Single match by ID |
| `GET` | `/get/groups` | All 12 groups with standings |
| `GET` | `/get/group?name=A` | Single group by name |
| `GET` | `/get/teams` | All 48 teams |
| `GET` | `/get/teams?group=A` | Teams filtered by group |
| `GET` | `/get/team/:id` | Single team by ID |
| `GET` | `/get/team?name=Brazil` | Single team by name |
| `GET` | `/get/stadiums` | All 16 stadiums |
| `GET` | `/get/stadium/:id` | Single stadium by ID |
| `GET` | `/health` | API health & DB status |
| `GET` | `/donate/recent` | Recent donations |
| `GET` | `/donate/currencies` | Supported crypto currencies |
| `POST` | `/donate/create` | Create a new donation |
| `GET` | `/donate/status/:orderId` | Check donation status |

### 🔒 Auth Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/register` | Register new user |
| `POST` | `/auth/authenticate` | Login & get JWT token |

### ✏️ Admin Endpoints (Requires `ACCESSCODEDEV`)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/data/group` | Create group |
| `PUT` | `/data/group/:id` | Update group |
| `DELETE` | `/data/group/:id` | Delete group |
| `POST` | `/data/team` | Create team |
| `PUT` | `/data/team/:id` | Update team |
| `DELETE` | `/data/team/:id` | Delete team |
| `POST` | `/data/game` | Create match |
| `PUT` | `/data/game/:id` | Update match (scores, status) |
| `DELETE` | `/data/game/:id` | Delete match |

---

### 📊 Response Examples

<details>
<summary><b>GET /get/games</b> — All matches</summary>

```json
{
  "games": [
    {
      "id": "1",
      "home_team_id": "1",
      "away_team_id": "2",
      "home_score": "0",
      "away_score": "0",
      "home_scorers": "null",
      "away_scorers": "null",
      "group": "A",
      "matchday": "1",
      "type": "group",
      "local_date": "06/11/2026 13:00",
      "stadium_id": "1",
      "finished": "FALSE",
      "time_elapsed": "notstarted",
      "home_team_name_en": "Mexico",
      "home_team_name_fa": "مکزیک",
      "away_team_name_en": "South Africa",
      "away_team_name_fa": "آفریقای جنوبی",
      "date": "2026-06-11T13:00:00.000Z"
    }
  ]
}
```
</details>

<details>
<summary><b>GET /get/teams</b> — All teams</summary>

```json
{
  "teams": [
    {
      "id": "37",
      "name_en": "Argentina",
      "name_fa": "آرژانتین",
      "fifa_code": "ARG",
      "groups": "J",
      "flag": "https://flagcdn.com/w320/ar.png"
    }
  ]
}
```
</details>

<details>
<summary><b>GET /get/stadiums</b> — All stadiums</summary>

```json
{
  "stadiums": [
    {
      "id": "11",
      "name_en": "MetLife Stadium",
      "name_fa": "استادیوم متلایف",
      "fifa_name": "New York/New Jersey Stadium",
      "city_en": "East Rutherford, NJ",
      "country_en": "United States",
      "capacity": 82500
    }
  ]
}
```
</details>

<details>
<summary><b>GET /health</b> — Service health</summary>

```json
{
  "status": "healthy",
  "timestamp": "2026-06-12T00:00:00.000Z",
  "uptime": 86400,
  "version": "1.0.5",
  "environment": "production",
  "database": {
    "status": "connected",
    "name": "worldcup2026"
  },
  "memory": {
    "used": "45 MB",
    "total": "128 MB"
  }
}
```
</details>

---

### 🔴 Tournament Stage Types

The `type` field identifies each match stage:

| Type | Stage | Matches | IDs |
|---|---|---|---|
| `group` | Group Stage | 72 | 1–72 |
| `r32` | Round of 32 | 16 | 73–88 |
| `r16` | Round of 16 | 8 | 89–96 |
| `qf` | Quarterfinals | 4 | 97–100 |
| `sf` | Semifinals | 2 | 101–102 |
| `third` | Third Place | 1 | 103 |
| `final` | Final | 1 | 104 |

---

### 📊 Status Codes

| Code | Meaning |
|---|---|
| `200` | ✅ Success |
| `400` | ❌ Bad Request |
| `401` | 🔒 Unauthorized |
| `404` | 🔍 Not Found |
| `429` | ⏱️ Rate Limit Exceeded |
| `500` | 💥 Server Error |

---

## 🏟️ Host Stadiums

| Stadium | City | Country | Capacity |
|---|---|---|---|
| Estadio Azteca | Mexico City | 🇲🇽 | 83,000 |
| AT&T Stadium | Dallas | 🇺🇸 | 94,000 |
| MetLife Stadium | East Rutherford | 🇺🇸 | 82,500 |
| Mercedes-Benz Stadium | Atlanta | 🇺🇸 | 75,000 |
| Arrowhead Stadium | Kansas City | 🇺🇸 | 73,000 |
| NRG Stadium | Houston | 🇺🇸 | 72,000 |
| Levi's Stadium | San Francisco | 🇺🇸 | 71,000 |
| SoFi Stadium | Los Angeles | 🇺🇸 | 70,000 |
| Lincoln Financial Field | Philadelphia | 🇺🇸 | 69,000 |
| Lumen Field | Seattle | 🇺🇸 | 69,000 |
| Hard Rock Stadium | Miami | 🇺🇸 | 65,000 |
| Gillette Stadium | Boston | 🇺🇸 | 65,000 |
| BC Place | Vancouver | 🇨🇦 | 54,000 |
| Estadio BBVA | Monterrey | 🇲🇽 | 53,500 |
| Estadio Akron | Guadalajara | 🇲🇽 | 48,000 |
| BMO Field | Toronto | 🇨🇦 | 45,000 |

---

## 🤝 Contributing

Contributions are welcome! Open a PR or issue.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### 💡 Project Ideas

- 📱 **Mobile App** — World Cup tracker with React Native / Flutter
- 📊 **Live Dashboard** — Scores, standings, and match stats
- 🤖 **Discord/Telegram Bot** — Match notifications and live scores
- 📈 **Data Visualization** — D3.js charts of team performance
- 🎮 **Prediction Game** — Let users predict match outcomes
- 🔔 **Push Notifications** — Alerts for favorite teams
- 📰 **Embedded Widget** — World Cup widget for any website

---

## 💝 Support

This API is **100% free and open-source**. If you find it useful, consider donating:

<a href="https://buymeacoffee.com/rahiminia" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

### Crypto Donations (USDT)

| Network | Address |
|---|---|
| **TRC20** (TRON) | `TH1cqV6bmZcmtV3SWDtH1N1roCEcAGpB7V` |
| **BEP20** (BSC) | `0xD492E850a67346b96C1F6107CC06E3132aAEec9A` |
| **ERC20** (Ethereum) | `0xD492E850a67346b96C1F6107CC06E3132aAEec9A` |

> ⚠️ Only send **USDT** on the correct network. Other assets will be lost.

---

## 📄 License

ISC License — see [LICENSE](LICENSE).

---

## 🔗 Links

- 🌐 **Live Site:** [worldcup26.ir](https://worldcup26.ir)
- 📖 **Swagger Docs:** [worldcup26.ir/api-docs](https://worldcup26.ir/api-docs/)
- 💻 **GitHub:** [rezarahiminia/worldcup2026](https://github.com/rezarahiminia/worldcup2026)
- 🌐 **FIFA Official:** [fifa.com/worldcup](https://www.fifa.com/fifaplus/en/tournaments/mens/worldcup/canadamexicousa2026)

---

<p align="center">
  ⭐ <b>Star this repo</b> if you find it useful!
</p>
