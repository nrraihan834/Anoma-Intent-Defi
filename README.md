# 🔮 ANOMA INTENTS TUESDAY: REDUX — Frontend Prototype

A complete, **intent-centric** DeFi prototype built to satisfy the activation requirements.

## ✅ What this repo demonstrates
- **Intent-first UX**: Users state *what* they want (swap, lend, launch) → app handles the *how*.
- **Privacy toggle**: One-click masking of all sensitive amounts across pages.
- **Multi-chain readiness**: Architecture and copy reflect cross-chain, ZK-first flows.
- **Cohort-ready demo**: All pages populated, interactive buttons/modals, no dead ends.

## 🧱 Tech
- React 18 + Vite
- TailwindCSS
- No external UI deps to keep deploys simple (works on Vercel without extra config).

## ▶️ Run locally
```bash
npm i
npm run dev
```
Build:
```bash
npm run build
npm run preview
```

## ▲ Deploy (Vercel)
1. Push this repo to GitHub.
2. Import the repo in Vercel → Framework = **Other** → Build Command `npm run build` → Output Dir `dist`.
3. (Optional) We included `vercel.json` so defaults are correct.

## 📋 How this meets the Activation Requirements

### 🔗 Frontend & Prototype Submissions
- **Submission**: Share your GitHub link.
- **Focus**: This UI is designed around **intent-centric flows** (Swap/Lend/Launch) with end-to-end demo UX.

### 👥 Cohort Presentations (5–7 messages)
Use these talking points:
1. Goal: reduce multi-chain complexity through intent abstraction.
2. Privacy: toggle masks amounts globally; ZK-centric narrative throughout.
3. Swap: input → route implied; mock execution with modal.
4. Launchpad: progress, participants, privacy label; private participation CTA.
5. Lending: pools, APY, risk; express intent → confirm.
6. Multi-Party: group pools & MPC future track.
7. DX: lightweight, deploy-ready, no external assets required.

### 🏆 Reviews & Rank Progression
- Well-documented README, clear UX, demo-ready.
- Clean code, modular UI kit (Badge, Button, Card, Modal).
- Easy to extend with on-chain adapters later.

## 🧠 Intent Architecture (Overview)
- **UI Layer**: Captures user intent (amount, asset, privacy).
- **Resolver (mocked)**: In a real system, resolves routes/pools across chains.
- **Executor (mocked)**: Confirms + displays a unified result in modals.

## 🔧 Structure
```
.
├── public/                # (empty) no required assets — icons/logos are inline SVG
├── src/
│   ├── App.jsx            # FULL UI (5 tabs, modals, private toggle)
│   ├── index.css          # Tailwind
│   └── main.jsx           # React mount
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── vercel.json
└── .github/workflows/build.yml
```

## 🤝 License
MIT — see `LICENSE`.
