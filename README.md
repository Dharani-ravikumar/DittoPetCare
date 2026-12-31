# DittoPetCare — Next.js + TypeScript + Tailwind CSS

This project was migrated from JavaScript/JSX to TypeScript/TSX. Existing page layouts, styling, assets, routes, product data, and Google Apps Script source have been preserved.

## Requirements
- Node.js 20.9 or newer (recommended: current Node.js LTS)
- npm

## Run in VS Code
1. Extract this ZIP file.
2. Open the extracted `pet_shop` folder in VS Code (the folder containing `package.json`).
3. Open **Terminal → New Terminal**.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000 in your browser.

## Production build
```bash
npm run build
npm start
```

## TypeScript check
```bash
npm run typecheck
```

## Project structure
```text
pet_shop/
├── public/                 # Existing website images and static assets
├── google-apps-script/     # Existing Google Apps Script integration
├── src/
│   ├── app/                # Next.js App Router pages and route layouts
│   ├── components/         # Shared UI (navbar, footer, cart, wishlist, etc.)
│   ├── homepage/           # Homepage sections
│   ├── AllServices/        # Service page components
│   └── data/               # Product catalogue data
├── next.config.mjs
├── tsconfig.json
├── next-env.d.ts
└── package.json
```

## Notes
- `.jsx` files are now `.tsx`; `.js` files under `src` are now `.ts` or `.tsx` as appropriate.
- The existing visual design and asset paths have intentionally been kept as-is.
- `npm install` refreshes `package-lock.json` with the TypeScript dependencies on your machine.
- If the site uses external services (for example Google Apps Script), keep its existing deployment settings and configure any required values in the relevant source before using those features.
