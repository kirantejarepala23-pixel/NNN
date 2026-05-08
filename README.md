# TourMate India — Smart Travel Guide

An intelligent travel decision support system and tourism assistant designed to make exploring India seamless, organized, and deeply engaging. **TourMate India** offers live weather updates, dynamic budget filtering, cultural insights, and a comprehensive database of 200+ destinations spanning across all 28 Indian states.

---

## 🌟 Key Features

- **200+ Curated Destinations**: Explore across all 28 Indian states with rich details, images, activities, and sub-places.
- **Dynamic Budget Filtering**: Filter destinations in real-time based on your budget, travel style, and preferences.
- **Live Weather Integration**: Plan your trips with real-time weather information, recommendations, and connectivity status warnings.
- **Smart Directions & Navigation**: Get location-based routing, distance estimates, and detailed directions.
- **Premium Responsive Interface**: Enjoy a custom, beautiful, and highly interactive user experience optimized for both mobile and desktop screens.

---

## 🛠️ Tech Stack

- **Core**: React 18, TypeScript, Vite
- **UI & Styling**: Tailwind CSS, shadcn-ui, Lucide React, Framer Motion
- **Database & Backend**: Supabase (PostgreSQL)
- **State Management & Data Fetching**: TanStack Query (React Query)
- **Linting & Formatting**: ESLint, Prettier

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18.0.0 or higher) and `npm` installed.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/kirantejarepala23-pixel/india-travel-genie.git
   cd india-travel-genie
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. **Start the local development server**:
   ```bash
   npm run dev
   ```
   *Your server will start on [http://localhost:8080/](http://localhost:8080/)*

---

## 📦 Production Build & Deployment

To generate the optimized production bundle:

```bash
npm run build
```

This will compile and optimize the assets into the `/dist` directory. The project is fully decoupled from third-party builders and is ready to be deployed to any major hosting platform of your choice:

- **Vercel**: Link your GitHub repository, specify the framework as **Vite**, and deploy instantly.
- **Netlify**: Connect your repository and configure build settings to `npm run build` and directory to `dist`.
- **GitHub Pages / AWS Amplify / Cloudflare Pages**: Standard static site deployment.

---

## 📄 License

This project is licensed under the MIT License. Feel free to use, modify, and distribute as needed.
