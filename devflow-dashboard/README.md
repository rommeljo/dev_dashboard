# DevFlow Dashboard

A responsive developer productivity analytics dashboard built with React and Recharts. Visualizes commit activity, pull request metrics, code review cycles, and deployment frequency across teams and repositories.

![DevFlow Dashboard](https://img.shields.io/badge/React-18.2-61DAFB?logo=react) ![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Real-time metrics** – commit frequency, PR merge rate, deployment pipeline status
- **Team overview** – per-contributor activity breakdown with trend indicators
- **Interactive charts** – line, bar, and area charts via Recharts
- **Dark/light theme** – persisted via localStorage
- **Fully responsive** – optimized for desktop and tablet

## Tech Stack

- React 18 (functional components + hooks)
- Recharts for data visualization
- Lucide React for iconography
- CSS custom properties for theming
- No external UI library — all components hand-rolled

## Getting Started

```bash
git clone https://github.com/yourusername/devflow-dashboard.git
cd devflow-dashboard
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx          # Navigation rail with active state
│   ├── MetricCard.jsx       # KPI cards with trend delta
│   ├── ActivityChart.jsx    # Commit/PR activity over time
│   ├── TeamTable.jsx        # Contributor stats table
│   └── DeploymentFeed.jsx   # Recent deployment events
├── hooks/
│   ├── useTheme.js          # Dark/light mode toggle hook
│   └── useMetrics.js        # Data fetching + polling hook
├── utils/
│   ├── formatters.js        # Date, number, percentage helpers
│   └── mockData.js          # Seeded mock dataset
└── pages/
    ├── Overview.jsx
    ├── Repositories.jsx
    └── Settings.jsx
```

## Configuration

Copy `.env.example` to `.env` and set your API base URL:

```env
REACT_APP_API_URL=https://api.yourservice.com
REACT_APP_POLL_INTERVAL=30000
```

The dashboard works fully offline using the built-in mock data layer when no API is configured.

## Screenshots

> Dashboard overview with commit frequency and PR merge rate charts.

## Roadmap

- [ ] GitHub OAuth integration
- [ ] GitLab API support  
- [ ] Slack notification webhooks
- [ ] CSV export for reports

## License

MIT
