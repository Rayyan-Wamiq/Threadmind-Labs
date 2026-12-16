# Threadmind Labs – React Website

Single-page React (Vite) website.

## Run
1. Install Node.js 18+ from https://nodejs.org
2. In this folder run:
   npm install
   npm run dev
3. Open the link shown in the terminal (usually http://localhost:5173)

## Build for hosting
npm run build   -> output in /dist (upload to Netlify, Vercel, any hosting)

## Edit
- All sections/text: src/App.jsx
- Colors, spacing, animations: src/styles.css (colors are CSS variables at the top)

# Docker

This project can be containerized with Docker. To start the app:

```bash
docker compose up --build
```

The app will be available at `http://localhost:3000`.

To stop the container, press `Ctrl+C` or run:
```bash
docker compose down
```
