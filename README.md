# 🚀 Balusani Sai Vardhan — Portfolio

An **antigravity-themed** developer portfolio built with **Next.js 14 + Tailwind CSS + Framer Motion**, featuring a live **Canvas scroll-sequence animation** system with floating particles, orbiting rings, and hexagonal grids.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Antigravity Canvas** | 200+ floating star/orb/dust particles that rise upward, react to mouse, and interconnect with glowing lines |
| **Scroll-Sequence Canvas** | Each section has its own canvas animation that responds to scroll progress — orbiting rings (Hero), DNA wave (About), hex grid (Skills), scan lines (Projects) |
| **Custom Cursor** | Plasma glowing dot with a trailing ring |
| **Framer Motion** | Page-entry animations, staggered reveals, parallax transforms |
| **Glitch Text FX** | CSS glitch animation on the hero name |
| **Holographic Cards** | Glassmorphism cards with hover neon-border glow |
| **Syncopate + Exo 2 + Space Mono** | Distinctive 3-font system (display / body / mono) |
| **Full Responsive** | Mobile-friendly layout throughout |

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS 3**
- **Framer Motion 11**
- **TypeScript**
- **Canvas API** (custom, no library)

---

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css        # Fonts, CSS variables, glitch/scanlines effects
│   │   ├── layout.tsx         # Root layout + metadata
│   │   └── page.tsx           # Main page — composes all sections
│   └── components/
│       ├── AntigravityCanvas.tsx  # Global floating particle system
│       ├── CustomCursor.tsx       # Plasma cursor + trail
│       ├── Navbar.tsx             # Sticky nav with active section tracking
│       ├── HeroSection.tsx        # Hero + orbiting rings canvas sequence
│       ├── AboutSection.tsx       # About + DNA wave canvas sequence
│       ├── SkillsSection.tsx      # Skills bars + hexagonal grid canvas
│       ├── ProjectsSection.tsx    # Projects cards + scan line canvas
│       ├── CertificationsSection.tsx  # Timeline certs + interests
│       └── ContactSection.tsx     # Contact cards + footer
├── public/                    # Static assets (add your photo here)
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Setup & Run

### Prerequisites
- **Node.js** v18+ 
- **npm** or **yarn**

### 1. Install dependencies
```bash
cd portfolio
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

---

## 🎨 Customization

### Colors (globals.css)
```css
:root {
  --plasma:  #00f5ff;   /* Cyan accent */
  --nebula:  #7b2fff;   /* Purple accent */
  --solar:   #ff6b35;   /* Orange accent */
  --stellar: #ffe566;   /* Yellow accent */
  --void:    #030508;   /* Background */
}
```

### Personal Info
Update these files with your details:
- `src/components/HeroSection.tsx` — name, subtitle, role
- `src/components/AboutSection.tsx` — bio, stats, education
- `src/components/SkillsSection.tsx` — skill levels and tags
- `src/components/ProjectsSection.tsx` — project list
- `src/components/CertificationsSection.tsx` — certifications
- `src/components/ContactSection.tsx` — email, phone, links

### Adding Your Photo
Place `photo.jpg` in `/public/` and add to AboutSection:
```tsx
import Image from 'next/image'
<Image src="/photo.jpg" alt="Sai Vardhan" width={400} height={400} className="rounded-2xl" />
```

---

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or push to GitHub and connect at [vercel.com](https://vercel.com) — it auto-detects Next.js.

---

## 📦 Canvas Scroll Sequence — How It Works

Each section mounts a `<canvas>` that:
1. Listens to `window.scroll` events
2. Calculates a `progress` value (0→1) as the section enters/leaves the viewport
3. Uses `progress` to drive animation parameters (ring expansion, wave amplitude, hex opacity, scan speed)
4. Runs on `requestAnimationFrame` for smooth 60fps rendering

The **global** `AntigravityCanvas` (fixed, full-screen) runs independently — 200 particles with upward velocity (antigravity), mouse repulsion force, and connection lines.

---

*Built with ⚡ by Balusani Sai Vardhan*
