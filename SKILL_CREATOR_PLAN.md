# Project: Skill-Creator - Advanced Tier List & Stats Builder

## 1. Core Concept
Skill-Creator is a high-end web platform designed for gaming communities to create, share, and analyze tier lists. It emphasizes deep customization, visual polish, and data-driven character comparison.

## 2. Feature Set

### A. Dynamic Tier List Builder
- **Flexible Rows**: Add, remove, and rename tiers (S, A, B, C, D by default).
- **Drag-and-Drop**: Smooth HTML5-based item movement between the "Library" and the "Tiers".
- **Customization**: Change tier colors and labels on the fly.

### B. Character Comparison & Stats
- **Stat Visualization**: Dynamic SVG bar charts for character attributes (HP, Attack, Defense, Speed, etc.).
- **Comparison Engine**: Select two characters to see a side-by-side statistical breakdown and visual delta.

### C. Advanced Theme Engine
- **Strictly Dark**: Three premium dark themes:
  - **Abyssal Blue** (Default): Corporate, clean, deep blues.
  - **Cyber Neon**: High-contrast purple and cyan with glowing accents.
  - **Emerald Shadow**: Stealthy dark green and black aesthetic.
- **Theme Prompt**: A text input where users can type commands like "go neon" or "make it forest" to trigger theme transitions.

### D. Localization (i18n)
- Full support for **Russian (RU)** and **English (EN)**.
- Real-time UI updates without page reload.

### E. Visual Polish
- **Glassmorphism**: Translucent panels with background blur.
- **Neon Accents**: Glowing borders and interactive highlights.
- **Smooth Transitions**: Animation for all state changes (theme swaps, drag events).

## 3. Site Structure (DOM)
- **Header**: Contains the Logo, Language Toggle, Theme Dropdown, and "Theme Prompt" input.
- **Main Workspace**:
  - **Left/Center**: Tier List Grid.
  - **Right**: Comparison & Stats Panel.
- **Bottom**: Character Library (Item Pool).
- **Footer**: Credits and version info.
