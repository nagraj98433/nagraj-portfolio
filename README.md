# Nagraj Vade — Portfolio

A modern developer portfolio built with **React 18 + Tailwind CSS v3 + Vite**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## 🏗️ Build for Production

```bash
npm run build
npm run preview   # preview the build locally
```

## 📁 Project Structure

```
nagraj-portfolio/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Root component
    ├── index.css         # Tailwind directives + global styles
    ├── data.js           # All portfolio content (edit here!)
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## ✏️ Customizing Content

All your portfolio content lives in **`src/data.js`**.
- Add/remove skills in `skillGroups`
- Update jobs in `experiences`
- Add projects in `projects`

## 🌐 Deploy to Vercel (Free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for auto-deploys.
