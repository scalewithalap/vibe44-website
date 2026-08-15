---
name: ui-styling-standards
description: Enforces the premium, dual-theme aesthetic of the Vibe44 landing page. Use when building or styling UI components.
---

# Vibe44 UI & Styling Standards

The Vibe44 landing page demands a premium, high-quality visual aesthetic. When you are styling elements or making design decisions, you MUST adhere strictly to these guidelines.

## When to use this skill

- When creating new UI components.
- When modifying colors, padding, typography, or layouts in existing components.
- When fixing UI bugs or contrast issues.

## How to use it

### 1. Theme-Aware Colors

Vibe44 uses a strictly curated color palette optimized for both Light and Dark modes.

- **Never use hardcoded, generic colors** (e.g., `text-gray-900`, `bg-white`, `border-gray-200`) unless explicitly required for a specific visual effect.
- **Always use theme variables** defined in `app/globals.css`:
  - `bg-background` and `text-foreground` for primary structural elements.
  - `text-muted-foreground` and `bg-muted` for secondary elements.
  - `border-border` (often with opacity, e.g., `border-border/50` or `border-border/80`) for subtle borders.
  - `bg-accent` and `text-accent-foreground` for highlighted or interactive areas.

### 2. Accent Colors & Glows

- If using an accent color like Orange, ensure you provide explicit contrast-aware shades for both modes.
  - _Example:_ Use `orange-600` for light mode and `dark:orange-400` for dark mode to maintain readability and vibrancy.
- Use subtle box-shadow glows to create depth, particularly in dark mode.

### 3. Glassmorphism & Depth

- Utilize the `glass-panel` utility class (defined in `globals.css`) or standard backdrop-blur utilities (`backdrop-blur-md bg-background/50`) for floating elements, headers, and cards.
- Add micro-borders (`border border-border/50`) to separate glass elements from the background.

### 4. Typography

- Use the established font families (e.g., `font-heading`, `font-body`).
- Structure pages with a single `<h1>` tag and semantic HTML5 hierarchy.

> **Failure to follow these rules will result in a UI that feels cheap and inconsistent. Always prioritize visual excellence.**
