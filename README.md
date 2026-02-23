# 💰 Finance Dashboard

A modern, responsive financial analytics dashboard built with **Next.js** and **TypeScript**. Track your income, expenses, and financial trends through interactive charts and a clean, intuitive UI.

🌐 **Live Demo:** [finance-dashboard-tau-self.vercel.app](https://finance-dashboard-tau-self.vercel.app)

---

## ✨ Features

- 📊 **Interactive Charts** — Visualize income vs. expenses over time with dynamic graphs
- 💳 **Transaction Tracking** — Log and categorize financial transactions
- 📈 **Financial Summaries** — At-a-glance overview of your financial health
- 🗂️ **Category Management** — Organize spending by custom categories
- 🌑 **Dark/Light Mode** — Comfortable viewing in any environment
- 📱 **Fully Responsive** — Optimized for desktop, tablet, and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Charts | Recharts / Chart.js |
| Deployment | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ARtoRiAs10/finance-dashboard.git
cd finance-dashboard/finance-dashboard

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
```

### Environment Variables

```env
# Add your environment variables here
DATABASE_URL=your_database_url
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

---

## 📁 Project Structure

```
finance-dashboard/
└── finance-dashboard/
    ├── app/                # Next.js App Router pages
    │   ├── (dashboard)/    # Dashboard layout & pages
    │   └── api/            # API routes
    ├── components/         # Reusable UI components
    │   ├── charts/         # Chart components
    │   └── ui/             # Base UI components
    ├── lib/                # Utilities & helpers
    └── public/             # Static assets
```

---

## 📸 Screenshots

> Visit the [live demo](https://finance-dashboard-tau-self.vercel.app) to explore the dashboard.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'feat: add your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source. See the repository for details.
