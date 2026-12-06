# Vishal Raman — Software Engineer & Web Developer Portfolio

A premium, interactive, and visually stunning 2.5D portfolio website built with **Next.js**, **React**, **TypeScript**, and **Framer Motion**. Designed with modern typography, smooth interactive layouts, glassmorphism card components, physics-based hover effects, and custom audio feedback.

Live Code Repository: [github.com/thevishalmisra/Portfolio-main_](https://github.com/thevishalmisra/Portfolio-main_)

---

## ✨ Features

- **🌀 Interactive Hero Canvas & Proximity Typography**: Custom text tracking variables that dynamically shift font-weight based on the visitor's cursor distance using advanced bounding algorithms.
- **🎴 2.5D Interactive Profile Card**: An advanced card layout featuring:
  - Real-time mouse/device tilt-and-shine physics.
  - Custom glassmorphic blur and light refraction overlays.
  - Custom dynamic favicon system.
- **🎓 Education Corner**: A clean, elegant academic timeline card showing a B.Tech in Computer Science & Engineering from I.M.S. Engineering College (IMSEC) affiliated with AKTU (2022 — 2026).
- **📂 Interactive Accordion Projects Section**: Accordion layout showcasing:
  - **SyncBoard**: A real-time collaborative digital whiteboard application.
  - **LearnFlow V1**: A coding tutorial platform with a browser-based editor, progress tracking, and a Gemini assistant.
  - **X Cleaner**: A local Playwright utility for cleaning up your own X posts, replies, and reposts.
  - **Medicare+**: A full-stack health dashboard with AI medical assistant.
- **💼 Works & Hackathons Timeline**: Interactive tilt cards mapping professional experience (including Software Developer Intern at Tata Steel, Jamshedpur) and awards (Aldea Challenge AKTU Finalist, Project Expo 2nd Place).
- **👥 Crowd Animation Canvas**: An animated bottom graphic inside the Contact section showing randomly generated walking characters powered by **GSAP** ticker updates on an HTML5 canvas.
- **🔉 Audio Feedback**: Discrete, immersive audio clicks that play during navigation and hover events.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js (App Router)](https://nextjs.org/)
- **Core Library**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS variables
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://gsap.com/)
- **State & Themes**: `next-themes` (Dark/Light mode support)
- **Icons**: `react-icons` & `lucide-react`

---

## 🚀 Getting Started

Follow these steps to run the portfolio website locally on your computer:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher is recommended).

### 2. Clone the Repository
```bash
git clone https://github.com/thevishalmisra/Portfolio-main_.git
cd Portfolio-main_
```

### 3. Install Dependencies
Install all package dependencies using npm:
```bash
npm install
```

### 4. Run the Development Server
Start the local Next.js development server:
```bash
npm run dev
```

### 5. Access the Web Application
Open your browser and navigate to:
* **[http://localhost:3000](http://localhost:3000)**

---

## 📂 Project Structure

```text
├── app/
│   ├── components/       # Reusable React components (Navbar, Screen, ProfileCard, etc.)
│   │   └── sections/     # Main page components (Home, About, Works, Projects, Contact)
│   ├── content/          # Portfolio JSON data records (Experience, Projects, Side-hustles)
│   ├── context/          # Context providers for global states (Preloader, Active View)
│   ├── utils/            # Helper utility scripts (e.g. sound effect manager)
│   ├── layout.tsx        # HTML metadata and root font definitions
│   ├── globals.css       # Core typography tokens and fluid layout classes
│   ├── icon.tsx          # Dynamic favicon generator route
│   └── page.tsx          # Main entry route importing layout wrapper
├── public/
│   ├── project/          # Custom mockups for project cards
│   ├── sounds/           # Navigation sound files
│   └── self.png          # About section profile picture
```

---

## 📝 License
This project is open-source and available under the MIT License. Feel free to customize and use it for your own portfolio.
