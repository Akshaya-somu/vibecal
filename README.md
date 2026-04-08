# 🌈 VibeCal – Plan Your Time with a Vibe

🔗 **Live Demo:** https://vibecal-roan.vercel.app/

VibeCal is a modern, mood-driven calendar web application that transforms everyday planning into an engaging and visually rich experience.
It combines smooth animations, dynamic monthly themes, and intuitive interactions to make scheduling feel **alive, aesthetic, and interactive** ✨

---

## 🎯 Overview

Traditional calendars focus only on functionality.
**VibeCal enhances that experience** by blending productivity with design, motion, and visual storytelling.

Each month presents a unique vibe through imagery and UI, making planning more expressive and enjoyable.

---

## ✨ Features

### 📅 Interactive Calendar

* Smooth month-to-month navigation
* Wall-calendar inspired layout
* Fully responsive across devices

### 🔄 Smart Date Range Selection

* Select start and end dates seamlessly
* Clear visual indicators for selected range
* Highlighted range for better clarity

### 📝 Notes System

* Add notes to a specific date or range
* Edit and delete notes easily
* Persistent storage using localStorage

### 🎨 Dynamic Monthly Vibes

* Unique hero image for each month
* Visual consistency across calendar and notes panel
* Enhances user experience with mood-based UI

### 🌙 Light & Dark Mode

* Smooth theme switching
* Carefully designed dark mode with depth and contrast
* User preference saved automatically

### 🎬 Smooth Animations

* Month transition animations
* Hover and tap micro-interactions
* Animated notes panel
* Subtle background motion for a premium feel

---

## 🛠️ Tech Stack

* ⚛️ React 19
* ⚡ Vite
* 🎨 Tailwind CSS
* 🎬 Framer Motion
* 📅 date-fns
* 🎯 lucide-react

---

## 🚀 Getting Started

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Run locally

```bash
npm run dev
```

### 3️⃣ Build for production

```bash
npm run build
```

### 4️⃣ Preview production build

```bash
npm run preview
```

---

## 🌐 Deployment (Vercel)

1. Push your project to GitHub
2. Go to https://vercel.com and sign in
3. Click **Add New → Project**
4. Import your repository
5. Use the following settings:

   * Framework: `Vite`
   * Build Command: `npm run build`
   * Output Directory: `dist`
6. Click **Deploy**

✔ Every push to `main` will automatically redeploy your app

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── Header.jsx        # Header + Theme Toggle
│   ├── Hero.jsx          # Monthly Hero Section
│   ├── CalendarGrid.jsx  # Calendar Layout
│   ├── DateCell.jsx      # Individual Date UI & Animations
│   ├── NotesPanel.jsx    # Notes Management
│   └── ThemeToggle.jsx   # Dark/Light Toggle
│
├── hooks/
│   └── useLocalStorage.js # Persistent State
│
├── App.jsx               # Main App Logic
├── index.css             # Global Styles
└── main.jsx              # Entry Point

public/
└── images/               # Monthly Background Images
```

---

## 💡 Design Highlights

* Glassmorphism UI with blur effects
* Gradient-based selection and highlights
* Smooth transitions and micro-interactions
* Balanced spacing and visual hierarchy
* Dark mode with improved contrast and depth

---

## 📌 Notes

* Images are dynamically loaded from:

  ```
  public/images/<month>.jpg
  ```
* Notes and theme preferences are stored in **localStorage**
* Fully frontend-based application (no backend required)

---


## 👩‍💻 Author

**Akshaya Somu**
Frontend Developer

---

## ✨ Final Thought

> “Planning shouldn’t feel like a task — it should feel like a vibe.” 🌸
