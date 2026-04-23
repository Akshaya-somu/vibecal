# 🌈 VibeCal – Plan Your Time with a Vibe

🔗 **Live Demo:** https://vibecal-roan.vercel.app/

VibeCal is a modern, mood-driven calendar web application that transforms everyday planning into an engaging and visually rich experience.
It blends productivity with smooth animations, dynamic themes, and interactive design — making scheduling feel **alive, aesthetic, and intuitive** ✨

---

## 🎯 Overview

Traditional calendars focus only on functionality.
**VibeCal enhances that experience** by combining planning with motion, depth, and visual storytelling.

Each month brings a unique vibe through imagery and UI transitions — turning simple planning into a more expressive experience.

---

## ✨ Features

### 📅 Interactive Calendar

* Smooth navigation between months
* Wall-calendar inspired layout
* Fully responsive across devices

---

### 🔄 Smart Date Range Selection

* Select start and end dates seamlessly
* Clear visual indicators for selection
* Highlighted range for better clarity

---

### 📝 Notes System

* Add notes to a specific date or range
* Edit and delete notes easily
* Persistent storage using localStorage

---

### 🎨 Dynamic Monthly Vibes

* Unique hero image for each month
* Consistent visuals across calendar and notes panel
* Enhances planning with mood-based UI

---

### 🌙 Light & Dark Mode

* Smooth theme switching
* Carefully designed dark mode with depth and comfort
* User preference saved automatically

---

### 🎬 Advanced Animations & Motion

* Realistic **3D page-flip animation** for month navigation 📖
* Direction-aware transitions (like flipping a real diary)
* Smooth, lightweight motion with improved timing
* Depth-based animation with perspective and hinge behavior
* Subtle hover effects and micro-interactions
* Animated background elements for a premium feel

---

### 🔊 Flip Sound Effects (Optional)

* Toggleable page flip sound for better interaction feedback
* Uses short, natural paper-like sound
* Supports **custom audio files** (add to `public/sounds`)
* Only the initial part of the sound is played for realism

---

### 💎 UI Enhancements

* Glassmorphism design with blur effects
* Softer, more transparent notes panel
* Improved shadows and depth during animations
* Smooth visual transitions across themes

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
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── CalendarGrid.jsx
│   ├── DateCell.jsx
│   ├── NotesPanel.jsx
│   └── ThemeToggle.jsx
│
├── hooks/
│   └── useLocalStorage.js
│
├── App.jsx
├── index.css
└── main.jsx

public/
├── images/        # Monthly backgrounds
└── sounds/        # Optional flip sounds
```

---

## 💡 Design Highlights

* Realistic page-flip interaction inspired by physical diaries 📖
* Depth, perspective, and motion-driven UI
* Clean, modern layout with strong visual hierarchy
* Smooth, responsive user experience
* Carefully balanced animations (not too heavy, not too plain)

---

## 📌 Notes

* Images are loaded from:

  ```
  public/images/<month>.jpg
  ```
* Flip sounds (optional):

  ```
  public/sounds/<your-audio-file>
  ```
* Notes and theme preferences are stored in **localStorage**
* Fully frontend-based (no backend required)

---

## 👩‍💻 Author

**Akshaya Somu**
Frontend Developer

---

## ✨ Final Thought

> “Planning shouldn’t feel like a task — it should feel like a vibe.” 🌸
