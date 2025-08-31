module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Healing Trust
        primary: {
          DEFAULT: "#4A7C59", // custom healing green
          50: "#F0F4F1", // very light healing green
          100: "#D4E4D8", // light healing green
          200: "#A8C9B0", // medium light healing green
          300: "#7CAE88", // medium healing green
          400: "#639570", // medium dark healing green
          500: "#4A7C59", // base healing green
          600: "#3E6B4A", // dark healing green
          700: "#325A3C", // darker healing green
          800: "#26492D", // very dark healing green
          900: "#1A381F", // darkest healing green
        },
        // Secondary Colors - Clear Communication
        secondary: {
          DEFAULT: "#5B9BD5", // custom communication blue
          50: "#F0F6FC", // very light communication blue
          100: "#D6E8F5", // light communication blue
          200: "#AED1EB", // medium light communication blue
          300: "#85BAE1", // medium communication blue
          400: "#70AADB", // medium dark communication blue
          500: "#5B9BD5", // base communication blue
          600: "#4D84B8", // dark communication blue
          700: "#3F6D9B", // darker communication blue
          800: "#31567E", // very dark communication blue
          900: "#233F61", // darkest communication blue
        },
        // Accent Colors - Emergency Alerts
        accent: {
          DEFAULT: "#FF6B6B", // custom emergency red
          50: "#FFF5F5", // very light emergency red
          100: "#FFE3E3", // light emergency red
          200: "#FFC7C7", // medium light emergency red
          300: "#FFABAB", // medium emergency red
          400: "#FF8B8B", // medium dark emergency red
          500: "#FF6B6B", // base emergency red
          600: "#E55A5A", // dark emergency red
          700: "#CC4949", // darker emergency red
          800: "#B23838", // very dark emergency red
          900: "#992727", // darkest emergency red
        },
        // Background Colors
        background: "#FAFAFA", // clean medical background
        surface: "#F5F7FA", // subtle content separation
        // Text Colors
        text: {
          primary: "#2D3748", // gray-800 - professional clarity
          secondary: "#718096", // gray-500 - supporting details
        },
        // Status Colors
        success: "#48BB78", // green-400 - health progress
        warning: "#ED8936", // orange-400 - health caution
        error: "#E53E3E", // red-500 - critical alerts
        // Border Colors
        border: {
          DEFAULT: "#E2E8F0", // gray-200 - clean borders
          accent: "#4A7C59", // primary - emergency borders
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        headline: ['Noto Sans Devanagari', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Noto Sans Devanagari', 'sans-serif'],
      },
      fontWeight: {
        'headline-normal': '400',
        'headline-semibold': '600',
        'headline-bold': '700',
        'body-normal': '400',
        'body-medium': '500',
        'cta-semibold': '600',
        'accent-light': '300',
      },
      boxShadow: {
        'emergency': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'gentle': '0 2px 8px rgba(0, 0, 0, 0.05)',
      },
      borderWidth: {
        'accent': '2px',
      },
      transitionDuration: {
        'gentle': '300ms',
      },
      transitionTimingFunction: {
        'gentle': 'ease-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
}