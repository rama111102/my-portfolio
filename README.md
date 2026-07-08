# Rama Portfolio

A premium, futuristic portfolio website built with React 19, Vite, Tailwind CSS, and Framer Motion.

## Features

- Dark futuristic theme with glassmorphism UI
- Blue, purple, and cyan gradient accents
- Smooth scroll animations and Framer Motion transitions
- Typing animation in hero section
- Animated skill progress bars
- Project showcase with tech badges
- Education timeline
- Certification cards
- Contact form with EmailJS integration
- Fully responsive design
- Mouse-follow glow effect
- Scroll progress indicator

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- Framer Motion
- React Icons
- React Router DOM
- EmailJS
- React Typed

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Environment Variables

Create a `.env` file in the root directory for EmailJS:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Customization

1. **Profile Image**: Replace `public/profile.svg` with your photo (`profile.png` or `.svg`)
2. **Resume**: Replace `public/resume.pdf` with your actual resume
3. **Project Images**: Add screenshots to `public/projects/`
4. **Personal Info**: Update `src/utils/constants.js`
5. **Projects**: Edit `src/data/projects.js`
6. **Skills**: Edit `src/data/skills.js`
7. **Social Links**: Update GitHub, LinkedIn, and email in `src/utils/constants.js`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── data/           # Static data (projects, skills, etc.)
├── hooks/          # Custom React hooks
├── layouts/        # Page layouts
├── pages/          # Route pages
├── styles/         # Global CSS and animations
└── utils/          # Constants and utilities
```

## License

MIT
