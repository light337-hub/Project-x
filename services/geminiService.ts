import { WaveConfig } from "../types";

const modelName = 'gemini-3-flash-preview';

// This module must not call Gemini directly from the browser.
// A trusted server-side endpoint should own the secret and perform validation/rate limiting.

export const fallbackWave: WaveConfig = {
  enemies: [
    { type: 'scout', count: 5, speed: 2, hp: 10, color: '#34d399', formation: 'v' },
    { type: 'fighter', count: 2, speed: 1.5, hp: 30, color: '#60a5fa' }
  ],
  flavorText: "System initialized. Engaging standard defense protocols."
};

export const generateWave = async (level: number, playerPerformance: string): Promise<WaveConfig> => {
  try {
    const response = await fetch('/api/generate-wave', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level, playerPerformance })
    });
    if (!response.ok) throw new Error(`Wave generation failed: ${response.status}`);
    const data = await response.json();
    return data as WaveConfig;
  } catch (error) {
    console.error("Gemini wave generation unavailable; using fallback wave:", error);
    return fallbackWave;
  }
};
