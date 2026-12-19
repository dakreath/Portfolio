# Dak Mun: Portfolio

My portfolio, built with React, Vite and Tailwind CSS. Dark, glassy, and only four colors.

**Live:** https://dakreath.github.io/Portfolio/

## Why 4-Colorable?

In MATH 240 this semester I learned about k-colorable graphs: any map can be colored with just four colors so no two neighbours match. I loved the idea, so I built the site around it. Every element uses one of four colors (pink, white, orange, red), and my logo `<Dak Mun />` alternates two, so no two letters side by side match.

## Features

- **Sections:** Hero, About, Projects, Milestones, Skills, Contact
- **Quick Sort:** pick what you want from me, get a pre-filled email
- **Glass layers:** each section slides over the last
- **Extras:** a welcome screen that greets you by name, light/dark mode, a ⌘K menu, a four-color line that tracks your scroll
- **Accessible:** keyboard and screen-reader friendly; animations turn off with "reduce motion"
- **Fast:** prerendered to HTML at build time, readable by search engines

## Tech stack

React 18 (JSX) · Vite 5 · Tailwind CSS 3 · shadcn/ui + Radix UI · Lucide icons · Fontsource · Web3Forms (contact form) · GitHub Pages · ESLint + Prettier. No animation library: plain React and CSS.

## Structure

```
src/data/        all site text
src/components/  sections, layout, ui
src/hooks/       theme, scroll effects, intro animation
src/index.css    colors and global styles
public/          photo, screenshots, résumé
```

## Run it

```bash
npm install
npm run dev      # http://localhost:5173/Portfolio/
npm run check    # lint + build
```

For the contact form, copy `.env.example` to `.env` and add a free [Web3Forms](https://web3forms.com) key.
