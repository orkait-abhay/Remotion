# Ultimate Algorithm Showcase 🚀

A high-fidelity, professional motion graphics presentation of Data Structures and Algorithms, built entirely using **Remotion**. This project visualizes complex computational concepts with a modern "Bento-Box" technical HUD aesthetic.

![Technical Showcase Preview](https://github.com/user-attachments/assets/your-preview-image-link) *<!-- Replace with actual link or screenshot once rendered -->*

## ✨ Features

- **40-Second Cinematic Sequence**: Precisely timed 1200-frame animation at 30fps.
- **Interactive HUD Overlay**: Real-time performance metrics, complexity trackers, and technical indicators.
- **Dynamic QuickSort Visualization**: Precise step-by-step partition and recursion animations.
- **Bento-Box UI Design**: Clean, structured layout using modern dark-mode palettes and Google Fonts (Outfit).
- **Cinematic Effects**:
  - Chromatic Aberration & Glitch transitions.
  - Motion blur and screen shake on high-impact events.
  - Particle systems and dynamic light rays.
- **Algorithm Comparison**: Side-by-side analysis of sorting efficiencies (QuickSort vs. Others).

## 🛠️ Tech Stack

- **[Remotion](https://www.remotion.dev/)**: React-based video creation framework.
- **React**: Component-based UI logic.
- **Bun**: Fast JavaScript runtime and package manager.
- **TypeScript**: Type-safe animation logic.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Bun](https://bun.sh/) installed on your system. If not, you can use `npm`.

### Initialization

To initialize the project and install all necessary dependencies, run:

```bash
bun install
```

*Or with npm:*
```bash
npm install
```

### Running the Project

To launch the **Remotion Studio** and preview the animation in real-time:

```bash
bun start
```

*Or with npm:*
```bash
npm start
```

### Rendering the Video

To render the final high-quality MP4 file:

```bash
bun run build
```

The output will be saved to `out/fast-algorithm-showcase.mp4`.

---

## 📂 Project Structure

- `src/UltimateAlgorithmShowcase.tsx`: The main orchestration component and timeline logic.
- `src/components/`: Modular building blocks for the video.
  - `HUDOverlay.tsx`: The technical interface elements.
  - `CodeEditor.tsx`: Syntax-highlighted live code typing.
  - `ArrayBlock3D.tsx`: Animated 3D blocks represent data elements.
  - `CinematicEffects.tsx`: Glows, particles, and light rays.
- `remotion.config.ts`: Configuration for the Remotion bundler and renderer.

## 📝 License

This project is created for educational and motion graphics demonstration purposes.
