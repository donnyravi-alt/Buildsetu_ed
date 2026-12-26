/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Immutable ASCENDARY source brand palette (preserved for landing & auth). */
        forest: {
          DEFAULT: "#153D32",
          deep: "#102E26",
        },
        sand: "#E9DFC9",
        ivory: "#F7F5EF",
        sage: "#8CA995",
        graphite: "#252C28",
        brass: "#B88B55",
        muted: "#68746D",
        border: "#E4E5DD",

        /* Theme-aware semantic workspace tokens (RGB vars preserve /opacity modifiers). */
        frame: "rgb(var(--asc-rgb-surface-frame) / <alpha-value>)",
        canvas: "rgb(var(--asc-rgb-surface-canvas) / <alpha-value>)",
        panel: "rgb(var(--asc-rgb-surface-panel) / <alpha-value>)",
        subtle: "rgb(var(--asc-rgb-surface-subtle) / <alpha-value>)",
        elevated: "rgb(var(--asc-rgb-surface-elevated) / <alpha-value>)",
        input: "rgb(var(--asc-rgb-surface-input) / <alpha-value>)",
        editor: "rgb(var(--asc-rgb-surface-editor) / <alpha-value>)",

        sidebar: {
          DEFAULT: "rgb(var(--asc-rgb-surface-sidebar) / <alpha-value>)",
          active: "rgb(var(--asc-rgb-surface-sidebar-active) / <alpha-value>)",
        },
        nav: {
          text: "rgb(var(--asc-rgb-nav-text) / <alpha-value>)",
          muted: "rgb(var(--asc-rgb-nav-muted) / <alpha-value>)",
          border: "rgb(var(--asc-rgb-nav-border) / <alpha-value>)",
          accent: "rgb(var(--asc-rgb-nav-accent) / <alpha-value>)",
        },

        ink: {
          primary: "rgb(var(--asc-rgb-text-primary) / <alpha-value>)",
          body: "rgb(var(--asc-rgb-text-body) / <alpha-value>)",
          secondary: "rgb(var(--asc-rgb-text-secondary) / <alpha-value>)",
          muted: "rgb(var(--asc-rgb-text-muted) / <alpha-value>)",
          accent: "rgb(var(--asc-rgb-text-accent) / <alpha-value>)",
        },

        line: {
          DEFAULT: "rgb(var(--asc-rgb-border-default) / <alpha-value>)",
          strong: "rgb(var(--asc-rgb-border-strong) / <alpha-value>)",
        },

        action: {
          bg: "rgb(var(--asc-rgb-action-primary-bg) / <alpha-value>)",
          fg: "rgb(var(--asc-rgb-action-primary-fg) / <alpha-value>)",
          hover: "rgb(var(--asc-rgb-action-primary-hover) / <alpha-value>)",
          secondary: "rgb(var(--asc-rgb-action-secondary-bg) / <alpha-value>)",
          "secondary-hover":
            "rgb(var(--asc-rgb-action-secondary-hover) / <alpha-value>)",
          "disabled-bg":
            "rgb(var(--asc-rgb-action-disabled-bg) / <alpha-value>)",
          "disabled-fg":
            "rgb(var(--asc-rgb-action-disabled-fg) / <alpha-value>)",
        },

        "focus-ring": "rgb(var(--asc-rgb-focus-ring) / <alpha-value>)",

        status: {
          "success-fg": "rgb(var(--asc-rgb-status-success-fg) / <alpha-value>)",
          "success-bg": "rgb(var(--asc-rgb-status-success-bg) / <alpha-value>)",
          "success-border":
            "rgb(var(--asc-rgb-status-success-border) / <alpha-value>)",
          "warning-fg": "rgb(var(--asc-rgb-status-warning-fg) / <alpha-value>)",
          "warning-bg": "rgb(var(--asc-rgb-status-warning-bg) / <alpha-value>)",
          "warning-border":
            "rgb(var(--asc-rgb-status-warning-border) / <alpha-value>)",
          "error-fg": "rgb(var(--asc-rgb-status-error-fg) / <alpha-value>)",
          "error-bg": "rgb(var(--asc-rgb-status-error-bg) / <alpha-value>)",
          "error-border":
            "rgb(var(--asc-rgb-status-error-border) / <alpha-value>)",
          "info-fg": "rgb(var(--asc-rgb-status-info-fg) / <alpha-value>)",
          "info-bg": "rgb(var(--asc-rgb-status-info-bg) / <alpha-value>)",
          "info-border": "rgb(var(--asc-rgb-status-info-border) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        sans: ['"DM Sans"', "Inter", "sans-serif"],
        mono: ['"DM Mono"', '"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        "ws-sm": "var(--asc-shadow-sm)",
        "ws-md": "var(--asc-shadow-md)",
        "ws-focus": "var(--asc-shadow-focus)",
      },
    },
  },
  plugins: [],
};
