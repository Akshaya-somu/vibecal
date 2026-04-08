# 🌈 VibeCal – Plan Your Time with a Vibe

VibeCal is a beautifully crafted, mood-driven calendar web app that transforms everyday scheduling into an engaging and aesthetic experience.
It combines smooth animations, dynamic themes, and intuitive interactions to make planning feel **alive, personal, and visually delightful** ✨

---

## 🎯 Overview

Unlike traditional calendars, **VibeCal focuses on experience**.
Each month carries its own vibe, and users can interact with dates seamlessly while maintaining a clean, modern UI.

---

## ✨ Key Features

### 📅 Interactive Calendar

- Navigate smoothly between months
- Clean wall-calendar inspired layout
- Fully responsive (desktop + mobile)

### 🔄 Smart Date Range Selection

- Select start and end dates effortlessly
- Visual highlighting for selected range
- Clear indication of start, end, and in-between days

### 📝 Notes System

- Add notes for a specific date or date range
- Edit and delete notes easily
- Persistent storage using localStorage

### 🎨 Dynamic Monthly Vibes

- Each month displays a unique hero background
- UI adapts visually to match the selected month
- Creates a mood-based planning experience

### 🌙 Light & Dark Mode

- Smooth theme switching
- Carefully designed dark mode with depth and contrast
- User preference saved automatically

### 🎬 Smooth Animations (Framer Motion)

- Page load animations
- Calendar transitions between months
- Hover and tap micro-interactions
- Animated note interactions

---

## 🛠️ Tech Stack

- ⚛️ React 19
- ⚡ Vite
- 🎨 Tailwind CSS
- 🎬 Framer Motion
- 📅 date-fns
- 🎯 lucide-react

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

### 4️⃣ Preview build

```bash
npm run preview
```

---

## 📁 Project Structure

```
src/
 ├── components/
 │   ├── Header.jsx        # Navigation + Theme toggle
 │   ├── Hero.jsx          # Monthly visual banner
 │   ├── CalendarGrid.jsx  # Calendar layout
 │   ├── DateCell.jsx      # Individual date UI & interactions
 │   ├── NotesPanel.jsx    # Notes system
 │
 ├── hooks/
 │   └── useLocalStorage.js # Persistent state handling

public/
 └── images/               # Month-based backgrounds
```

---

## 💡 Design Highlights

- Glassmorphism UI with blur effects
- Gradient-based selections and highlights
- Smooth visual hierarchy between hero, calendar, and notes
- Carefully tuned spacing and transitions for aesthetic balance

---

## 📌 Notes

- Images are loaded dynamically from:

  ```
  public/images/<month>.jpg
  ```

- Notes and theme preferences are stored in **localStorage**
- Fully frontend-focused (no backend required)

---

## 🎥 Demo (To Be Added)

👉 Add your Loom / YouTube link here

---

## 🌐 Live Demo (Optional)

👉 Deploy on Vercel / Netlify and add link here

---

## 💙 Author

**Akshaya Somu**
B.Tech CSE | Frontend Developer

---

## ✨ Final Thought

> “Planning shouldn’t feel like a task — it should feel like a vibe.” 🌸
