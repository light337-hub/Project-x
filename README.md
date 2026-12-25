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

## Important API-key security note

The current `vite.config.ts` defines `process.env.GEMINI_API_KEY` in the browser build. Values injected this way are visible to anyone who can inspect the deployed JavaScript bundle. A Gemini key must not be placed in a Vite client-side define or any `VITE_*` variable.

Before public production use, move Gemini requests behind a server-side API endpoint or trusted serverless function. The server should read the key from its private environment, validate requests and apply appropriate rate limits. Rotate any key that may previously have been bundled into a public build.

The client-side code currently calls the Gemini SDK directly; the documentation does not claim that the server-side proxy migration has already been implemented.

## Build

```bash
npm run build
npm run preview
```

## Project status

This repository is a prototype/demo application. Confirm the live deployment, configure the API securely and run a production build before describing it as production-ready.

## Maintainer

Prabhakar J · [Portfolio](https://prabhakar-j-portfolio.vercel.app) · [GitHub](https://github.com/light337-hub)
