@import "tailwindcss";

@theme {
  --font-display: "Bricolage Grotesque", "Noto Sans Gujarati", system-ui, sans-serif;
  --font-sans: "DM Sans", "Noto Sans Gujarati", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;

  --color-canvas: #FAFBF9;
  --color-surface: #FFFFFF;
  --color-surface-muted: #F2F5F1;
  --color-border-hairline: #DDE4DD;
  --color-ink: #14261E;
  --color-ink-muted: #4A5D52;
  --color-ink-subtle: #64756B;
  --color-brand: #1B5E3F;
  --color-brand-hover: #144A31;
  --color-brand-soft: #EBF2EE;
  --color-harvest: #A36E16;
  --color-harvest-light: #E8B85B;
}

@layer base {
  html {
    scroll-behavior: smooth;
    font-family: var(--font-sans);
    background-color: var(--color-canvas);
    color: var(--color-ink);
  }

  h1, h2, h3, h4 {
    font-family: var(--font-display);
    text-wrap: balance;
  }

  :focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 2px;
  }
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
