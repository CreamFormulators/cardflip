# 3D Card Flip (Next.js + framer-motion)

A minimal Next.js app that implements the Framer-style **3D card flip** interaction using `framer-motion`. Click the card to flip; hover to tilt with a 3D parallax effect.

> The flip behavior is packaged as a reusable Higher-Order Component (`withClick`), so you can wrap your own card component easily.

---

## Features
- **Reusable HOC** (`withClick`) that adds flip + 3D tilt to any card-like component.
- **Next.js** ready for Vercel.
- Zero CSS frameworks; just a small `globals.css` and inline styles.
- Clean, production-friendly spring settings (stiffness/damping) you can tweak.

---

## Quickstart (Local)

```bash
# 1) Install dependencies
npm install

# 2) Run dev server
npm run dev

# 3) Open
# http://localhost:3000
```

Project structure:
```
my-flip-app/
├─ package.json
├─ jsconfig.json
├─ vercel.json                # optional
├─ .gitignore
├─ pages/
│  ├─ _app.js
│  └─ index.js
├─ components/
│  ├─ withClick.js
│  └─ SimpleCard.js
└─ styles/
   └─ globals.css
```

---

## One‑Click Deploy to Vercel

If you've pushed this repo to GitHub (or forked it), you can deploy instantly:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_REPOSITORY_URL)

> **Replace `YOUR_REPOSITORY_URL`** with your GitHub HTTPS URL (e.g., `https://github.com/yourname/my-flip-app`).  
> After clicking, Vercel will import the repo, detect Next.js, and deploy using the default settings.

### Alternative: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## How to Use the Flip HOC

1. Build your own card component that accepts a `variant` prop with two values: `"Front"` and `"Back"`.
2. Wrap it with the HOC:

```js
import withClick from "@/components/withClick"
import MyCard from "@/components/MyCard"

const FlippableCard = withClick(MyCard)
```

3. Render it:

```jsx
<FlippableCard width="320px" height="220px" />
```

The HOC:
- Animates between front/back on **click**.
- Tilts in 3D based on **mouse position**.
- Uses spring physics (stiffness 300, damping 40).

You can tune the spring values in `components/withClick.js`:

```js
const spring = { type: "spring", stiffness: 300, damping: 40 }
```

---

## Tips

- If you ever see server‑side rendering warnings (rare for this), wrap the component with a dynamic import and disable SSR:

```js
import dynamic from "next/dynamic"
const Flippable = dynamic(() => import("@/components/withClick").then(m => m.default(MyCard)), { ssr: false })
```

- Want multiple cards? Just render multiple wrapped instances or pass different props for size/content.

---

## License

MIT — do anything you like, attribution appreciated.