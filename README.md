# Gemini Starfighter

Gemini Starfighter is a browser-based space shooter prototype. The game combines a canvas-based play experience with an optional Gemini-powered wave-generation service and predefined fallback waves.

## Features

- Browser-based game canvas
- Wave configuration represented with typed game data
- Optional Gemini generation for enemy-wave configuration
- Local fallback wave configuration when AI generation is unavailable
- Vercel deployment configuration

## Technology

- React and TypeScript
- Vite
- Google Gen AI SDK
- HTML Canvas

## Run locally

**Prerequisites:** Node.js and npm.

```bash
npm install
npm run dev
```

Create a local environment file based on `.env.example` for required server-side settings. Do not commit real credentials.

## API-key security

The browser client now sends wave-generation requests to a same-origin `/api/generate-wave` endpoint. A trusted server-side function must implement this endpoint, read `GEMINI_API_KEY` from private server environment variables, validate request payloads and apply rate limits.

The repository does not yet include that endpoint. AI wave generation will use the built-in fallback until the server-side function is deployed. Never add the Gemini key to Vite client-side defines or `VITE_*` variables. Rotate any key that may have been bundled into a public build.

## Build

```bash
npm run build
npm run preview
```

## Project status

This repository is a prototype/demo application. Confirm the live deployment, configure the API securely and run a production build before describing it as production-ready.

## Maintainer

Prabhakar J · [Portfolio](https://prabhakar-j-portfolio.vercel.app) · [GitHub](https://github.com/light337-hub)
