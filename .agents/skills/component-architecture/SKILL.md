---
name: component-architecture
description: Guides the creation of new React components using Framer Motion and project conventions. Use when adding new features or sections.
---

# Component Architecture & Animation

Vibe44 uses a modern React architecture with Framer Motion for animations. Components should be focused, reusable, and dynamic.

## When to use this skill
- When architecting a new page section or reusable component.
- When adding interactivity or animations to the UI.

## How to use it

### 1. Framer Motion Integration
- The UI should feel alive. Use `framer-motion` for micro-animations and scroll-triggered reveals.
- Use `whileInView` for scroll animations (e.g., `<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>`).
- Add hover micro-interactions (e.g., `whileHover={{ scale: 1.02 }}`) to interactive elements like buttons and cards.
- Keep animation durations snappy (e.g., `duration: 0.3` to `0.6`). Avoid sluggish transitions.

### 2. Core Reusable Components
Before building a custom effect from scratch, check if a reusable component exists:
- **`SpotlightCard`**: Use for feature cards that require a premium mouse-tracking spotlight effect.
- **`BorderGlow`**: Use for elements that need dynamic, glowing borders based on HSL color parsing.

### 3. Icons
- Always use `lucide-react` for iconography.
- Standardize icon sizes (e.g., `w-5 h-5`) and ensure they respect the theme colors (e.g., `text-foreground` or `text-muted-foreground`).

### 4. Accessibility & Structure
- Ensure all interactive elements have focus states (e.g., `focus-visible:ring-2 focus-visible:ring-accent`).
- Provide `aria-label` attributes for icon-only buttons.
- Ensure text contrast ratios meet minimum accessibility standards (this is usually handled by following the `ui-styling-standards` skill).
