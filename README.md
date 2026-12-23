# Manvinder Singh Dhillon — IoT & Drone Portfolio

Personal portfolio website for **Manvinder Singh Dhillon** (IoT Developer, Drone Pilot, and Founder of **IoTSolvez**), featuring an interactive 3D **DJI Mavic 3 Pro** showcase and a playable 3D **Industrial Drone Testing Facility** simulation at `/game`.

## Features

- **Interactive 3D DJI Mavic 3 Pro (`src/components/DroneModel.jsx`, `src/utils/mavicBuilder.js`)**:
  - Custom procedural Three.js Mavic 3 Pro with Hasselblad triple-camera gimbal, folding arm geometry, spinning propellers, and ground grid.
  - Autonomous patrol flight when idle, cursor steering on hover, dark/light card theme toggle, and automatic `IntersectionObserver` pause when offscreen.
- **3D Industrial Drone Testing Facility (`src/game/`)**:
  - Modular Three.js aerospace hangar with exposed steel roof trusses, concrete epoxy floor, dynamic overhead gantry crane, spinning wind turbines, maintenance bay, and elevated glass control room.
  - **3 Simulation Modes**:
    - **Standard**: 90m hangar course with 5 checkpoints and precision landing on Pad B.
    - **Precision**: Extended 130m course with moving calibration gates, dynamic Pad B placement, and a branching high-altitude bonus checkpoint path.
    - **Open Sky**: Exit through the open hangar door into an infinite outdoor flight range with sky dome, runway apron, and endless aerial checkpoints.
  - **Flight Controls**: Desktop (`WASD` / Arrow keys, `Q/E` yaw, `Space/Shift` altitude, `F` turbo boost, `C` 1st/3rd-person camera, `P` pause) and Mobile (**Gyroscope** tilt-to-fly with zero calibration + touch altitude controls).
- **Performance & SEO**:
  - Route-level and section-level `React.lazy` code splitting and manual vendor chunking in `vite.config.js`.
  - Meta tags, Open Graph, Twitter Card, JSON-LD `Person` structured data, `public/robots.txt`, `public/sitemap.xml`, and custom `public/favicon.svg`.
- **Developer Credit Modal (`src/components/DeveloperPopup.jsx`)**:
  - Scroll-locked `<dialog>` popup in the footer for direct developer inquiries.

## Tech Stack

- React 18, Vite 6, Tailwind CSS v4
- Three.js, Framer Motion, GSAP, React Router DOM v7
- Lucide React, EmailJS

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
