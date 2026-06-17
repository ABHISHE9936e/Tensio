# Tensio 🎯

An interactive elastic SVG curve that follows your cursor and snaps back with a satisfying rubber-band effect — built with React and GSAP.

---

## ✨ Demo

Move your mouse over the line and watch it bend toward your cursor. Leave the area and it elastically springs back to center.

---

## 🛠️ Built With

- **React** — UI and state management
- **GSAP** — smooth animation engine
- **@gsap/react** — `useGSAP` hook for React integration
- **Vite** — fast dev server and bundler

---



### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ABHISHE9936e/Tensio.git

# Navigate into the project
cd tensio

# Install dependencies
npm install

# Install GSAP
npm install gsap @gsap/react

# Start the dev server
npm run dev
```

---



## 🧠 How It Works

The core is an SVG quadratic bezier curve (`Q` command):

```
M 10 250 Q [cursorX] [cursorY] 490 250
```

- `M 10 250` — start point (left)
- `Q x y` — control point that pulls the curve toward the cursor
- `490 250` — end point (right)

**On mouse move:** the control point follows the cursor using `offsetX/offsetY`, bending the curve in real time via GSAP.

**On mouse leave:** GSAP animates the control point back to center (`Q 250 250`) with an `elastic.out` ease for the snap-back effect.

---

## 📄 License

MIT — free to use and modify.

---

> Made with ❤️ by Abhishek
