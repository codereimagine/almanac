import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// Content-Security-Policy: only this origin, plus the live feeds the instruments
// read (USGS quakes + volcanoes, NOAA tides, Open-Meteo, MET.no) and city search.
// font-src allows data: (one inline face ships in the CSS). Build only — Vite dev
// injects CSS as inline <style> tags that this would block.
const CSP = [
  "default-src 'self'", "script-src 'self'", "style-src 'self'", "font-src 'self' data:", "img-src 'self'",
  "connect-src 'self' https://earthquake.usgs.gov https://volcanoes.usgs.gov https://api.tidesandcurrents.noaa.gov https://api.open-meteo.com https://geocoding-api.open-meteo.com https://api.met.no",
  "manifest-src 'self'", "worker-src 'self'", "base-uri 'self'", "form-action 'none'", "object-src 'none'",
].join("; ");
const csp = (): Plugin => ({
  name: "csp-meta",
  apply: "build",
  transformIndexHtml: (html) => html.replace(/<meta charset="UTF-8" \/>/, `$&\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

export default defineConfig({
  base: "/almanac/", // GitHub Pages serves from codereimagine.github.io/almanac/
  plugins: [
    csp(),
    react(),
    // Offline app shell, generated at build time like bewthr/uptyme/starnav.
    // Every built file is precached with its revision, so the service worker
    // changes on each deploy, installs the new shell up front and drops the
    // old one. No runtimeCaching: the live feeds (USGS, NOAA, Open-Meteo,
    // MET.no, geocoder) are cross-origin and never pass through the worker.
    VitePWA({
      injectRegister: false, // src/main.tsx registers sw.js after page load
      manifest: false, // public/manifest.webmanifest stays the manifest
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,woff2,webmanifest}"],
        // Activate a new version as soon as it installs, as the old sw.js
        // did. Set here because registerType only applies these when the
        // plugin injects its own registration script.
        skipWaiting: true,
        clientsClaim: true,
      },
    }),
  ],
  server: { port: 5180 },
  preview: { port: 4180 },
});
