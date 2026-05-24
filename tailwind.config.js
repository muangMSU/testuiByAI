/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "secondary-container": "#6cf8bb",
        "surface-container": "#e6eeff",
        "on-secondary-fixed": "#002113",
        "on-tertiary-container": "#b2bbc1",
        "secondary": "#006c49",
        "on-secondary": "#ffffff",
        "tertiary-fixed-dim": "#bfc8ce",
        "on-surface": "#0d1c2e",
        "on-secondary-fixed-variant": "#005236",
        "surface-container-high": "#dce9ff",
        "on-error-container": "#93000a",
        "on-error": "#ffffff",
        "primary-fixed": "#d2e4ff",
        "surface-tint": "#2d6197",
        "surface-container-low": "#eff4ff",
        "primary": "#00355f",
        "on-tertiary-fixed-variant": "#3f484d",
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "secondary-fixed-dim": "#4edea3",
        "surface-container-lowest": "#ffffff",
        "surface": "#f8f9ff",
        "tertiary-fixed": "#dbe4ea",
        "on-primary-container": "#8ebdf9",
        "tertiary-container": "#424b50",
        "surface-dim": "#ccdbf3",
        "inverse-surface": "#233144",
        "inverse-on-surface": "#eaf1ff",
        "background": "#f8f9ff",
        "on-surface-variant": "#42474f",
        "primary-container": "#0f4c81",
        "on-secondary-container": "#00714d",
        "on-primary-fixed": "#001c37",
        "surface-variant": "#d5e3fc",
        "tertiary": "#2c3539",
        "on-tertiary": "#ffffff",
        "inverse-primary": "#a0c9ff",
        "outline-variant": "#c2c7d1",
        "surface-bright": "#f8f9ff",
        "secondary-fixed": "#6ffbbe",
        "on-primary": "#ffffff",
        "on-tertiary-fixed": "#141d21",
        "on-background": "#0d1c2e",
        "outline": "#727780",
        "primary-fixed-dim": "#a0c9ff",
        "surface-container-highest": "#d5e3fc",
        "on-primary-fixed-variant": "#07497d"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "xl": "80px",
        "sm": "12px",
        "xs": "4px",
        "margin-desktop": "auto",
        "base": "8px",
        "md": "24px",
        "lg": "48px",
        "margin-mobile": "16px",
        "max-width": "1280px",
        "gutter": "24px"
      },
      "fontFamily": {
        "body-lg": ["LINE Seed Sans TH", "sans-serif"],
        "body-sm": ["LINE Seed Sans TH", "sans-serif"],
        "label-sm": ["LINE Seed Sans TH", "sans-serif"],
        "label-md": ["LINE Seed Sans TH", "sans-serif"],
        "headline-lg-mobile": ["LINE Seed Sans TH", "sans-serif"],
        "display-lg": ["LINE Seed Sans TH", "sans-serif"],
        "headline-lg": ["LINE Seed Sans TH", "sans-serif"],
        "body-md": ["LINE Seed Sans TH", "sans-serif"],
        "headline-md": ["LINE Seed Sans TH", "sans-serif"]
      },
      "fontSize": {
        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
        "body-sm": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
        "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
        "label-md": ["14px", {"lineHeight": "16px", "letterSpacing": "0.01em", "fontWeight": "600"}],
        "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "600"}],
        "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
        "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
        "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}]
      },
      boxShadow: {
        "medical-soft": "0 4px 12px 0 rgba(0, 53, 95, 0.08)",
        "medical-overlay": "0 12px 24px 0 rgba(0, 53, 95, 0.12)"
      }
    }
  }
}