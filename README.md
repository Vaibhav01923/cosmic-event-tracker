# Cosmic Event Tracker

A React-based web application for tracking NASA Near-Earth Objects (NEOs) and cosmic events.

## Features

- Real-time NASA NEO data visualization
- Date range filtering and sorting
- User authentication with Supabase
- Responsive design with Tailwind CSS
- Event details and hazard indicators

## Technologies Used

- React 19
- Vite
- Tailwind CSS
- Supabase (Authentication)
- NASA NEO API
- React Router

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (see .env.example)
4. Run development server: `npm run dev`
5. Build for production: `npm run build`

## Environment Variables

Create a `.env` file with:

- `VITE_NASA_API_KEY` - Your NASA API key
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key
