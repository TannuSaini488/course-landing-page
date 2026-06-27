# Lawctopus Landing Page Assignment

A premium, conversion-focused landing page for the **Mastering Contract Drafting and Freelancing** course built with **React + Vite**.

The goal of this project is to present the provided course content in a clean, modern, trustworthy layout with strong typography, smooth motion, and a polished SaaS-style visual system.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lenis
- Lucide React
- React Icons

## Features

- Premium landing page layout with clear conversion hierarchy
- Responsive design for desktop, tablet, and mobile
- Smooth scrolling powered by Lenis
- Reusable section and UI components
- Animated hero and subtle micro-interactions
- Faculty, curriculum, pricing, FAQ, and CTA sections
- Content-driven architecture using local data files

## Project Structure

```text
src/
  components/
    layout/
    ui/
  data/
  sections/
  styles/
  App.jsx
  main.jsx
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Scripts

- `npm run dev` - start the local development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build locally

## Content Source

The course content is stored in local data modules and rendered into the sections of the page.

- `src/data/siteContent.js`
- `src/data/advancedContent.js`

## Design Notes

- Clean, minimal, premium visual style
- Strong hierarchy and generous whitespace
- Soft borders, subtle shadows, and restrained accent colors
- Motion is kept calm and professional

## Images

The project uses Cloudinary-hosted images for the visual assets in the landing page.

## Media Handling

- Images are loaded from Cloudinary rather than bundled locally in the repo.
- This keeps the app lightweight and makes asset updates easier.
- Make sure any image URLs used in the data files are valid Cloudinary links.

## Notes

- The landing page is intended as a polished product-style experience rather than a direct website clone.
- The content and layout are separated so sections can be adjusted without rewriting copy.
