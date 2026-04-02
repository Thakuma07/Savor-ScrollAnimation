# Savor Scroll Animation

A stunning, smooth scroll-driven image reveal animation built with **Vite**, **GSAP**, and **Lenis**. This project features a unique layout by "Loose Structure" and premium animations that respond to the user's scroll.

## Features

- **Smooth Scrolling**: Integrated with [Lenis](https://github.com/darkroomengineering/lenis) for a buttery-smooth scrolling experience.
- **Dynamic Image Reveal**: Custom clipping and warping effects using **GSAP** and **ScrollTrigger**.
- **Modern Build Tool**: Powered by **Vite** for fast development and optimized production builds.
- **High-Performance Assets**: Uses `.webp` images for superior compression and quality.
- **Responsive Design**: Adapts seamlessly to different screen sizes.

## Tech Stack

- **Framework**: HTML/Vanilla JavaScript
- **Bundler**: [Vite](https://vitejs.dev/)
- **Animation**: [GSAP](https://greensock.com/gsap/) (GreenSock Animation Platform)
- **Scroll Library**: [Lenis](https://lenis.darkroom.engineering/)
- **Styling**: Vanilla CSS

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Version 18.x or higher)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation

1. Clone or download the repository.
2. Open the project folder in your terminal.
3. Install the dependencies:
   ```bash
   npm install
   ```

### Development

To start the local development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

### Production

To build the project for production:
```bash
npm run build
```
The optimized assets will be generated in the `dist` folder.

## Project Structure

- `index.html`: Main entry point.
- `script.js`: Core animation logic and image generation.
- `styles.css`: Global styles and layout.
- `public/`: Static assets (images in `.webp` format).
- `fonts/`: Custom fonts used in the design.
- `package.json`: Project dependencies and scripts.

## Credits

- **Design Inspiration**: Crafted by Codegrid.
- **Fonts**: Roslindale and SuisseIntl Mono.

---
Created by [thakuma.dev](https://thakuma.dev)
