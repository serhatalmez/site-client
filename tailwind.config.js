/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: true,
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "dark-1": "#202430",
        "dark-2": "#181A22",
        "dark-3": "#15171E",
        "dark-4": "#13141B",
        background: "#0E0E11",
        "light-1": "#FFFFFF",
        "light-2": "#707689",
        "light-3": "#5A6071",
        "light-4": "#313643",
        "yellow-1": "#FDD869",
        "yellow-2": "#FFC91A",
        "yellow-3": "#E4A50C",
        "yellow-4": "#4A3D13",
        "green-1": "#58F67B",
        "green-2": "#71E42A",
        "green-3": "#51D600",
        "green-4": "#21482C",
        "red-1": "#FF7676",
        "red-2": "#FF4D4D",
        "red-3": "#B14141",
        "red-4": "#4A1E20",
        "purple-1": "#6B39FF",
        "purple-2": "#9C7BFF",
        "gold-main": "#FFC91A",
        "gold-light": "#FFD94A",
        "gold-light-1": "#F5BE39",
        "light-blue": "#51A8FF",
        "dark-main": "#13141b",
        "dark-secondary": "#181A22",
        "gray-light": "#1D1E25",
        "gray-light-1": "#1E222E",
        "gray-extra-light": "#5A6071",
        "white-dark": "#CED1D8",
        foreground: "#838593",
        "dark-0a": "#0A0A0A",
        "gray-main": "#111218",
        "gray-secondary": "#202430",
        "gray-secondary-100": "#30303E",
        "gray-dark": "#0F1015",
        "gray-dark-1": "#1B1D23",
        "gray-lighter": "#1C1D27",
        "gray-b": "#1D1E25",
        "light-b": "#191B24",
        "white-b": "#E6E6E6",
        "deposit-green": "#71E42A",
        "skeleton-gray": "#e5e7eb",
        "payout-red": "#f33c3c",
        "payout-green": "#3cf3b1",
        "payout-gold": "#f6c45a",
        "success-toast": "#57f77a",
        "light-green": "#51FF8B",
        "info-toast": "#ffc919",
        "error-toast": "#ff2d30",
        "secondary-100": "#B1B1B1",
        "secondary-300": "#626262",
        "secondary-500": "#13151B",
        "secondary-b": "#171921",
        "modal-b": "#1D202A",
        "affiliates-tc": "#5A6071",
        transparent: "transparent",
        background: "hsl(var(--background))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "#15171E",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "#5a607135",
          ring: "hsl(var(--sidebar-ring))",
        },
      },

      boxShadow: {
        avatar: "0px 0px 10px 0px rgba(0, 0, 0, 0.1) inset",
        timer: "0px 4px 4px 0px #00000040 inset",
        "inner-sm":
          "inset 0px 1.5px 0px 0px #272C3A, inset 0px 6px 9px -4px rgba(0, 0, 0, 0.1), 0px 2px 0px 0px #1B1E28 !important",
        counter:
          "0px 5px 7.4px -2px rgba(0, 0, 0, 0.1), inset 0px 1.5px 0px #191B24",
        sidebarbox: "5px 0px 10px 0px rgba(0, 0, 0, 0.1) !important",
        chat: "-5px 0px 10px 0px rgba(0, 0, 0, 0.1)",
        inner: "inset 0px 2px 5.9px 0px #00000080",
        "bet-inner": "inset 0px 5px 7.4px -2px #0000001A",
        gray: "0px 1.5px 0px 0px #272C3A inset, 0px 6px 9px -4px rgba(0, 0, 0, 0.1), 0px 2px 0px 0px #1B1E28",
        "gray-main":
          "0px 1.5px 0px 0px #1B1F28 inset, 0px 6px 9px -4px rgba(0, 0, 0, 0.1), 0px 2px 0px 0px #1B1E28",
        "gray-reverse":
          "0px -1.5px 0px 0px #272C3A inset, 0px -6px 9px -4px rgba(0, 0, 0, 0.1), 0px -2px 0px 0px #1B1E28",
        "dark-secondary-box":
          "0px 1.5px 0px 0px #1B1F28 inset, 0px 6px 9px -4px rgba(0, 0, 0, 0.1), 0px 2px 0px 0px #1B1E28",
        gold: "0px 1.5px 0px 0px #FFDA63 inset, 0px 6px 9px -4px rgba(0, 0, 0, 0.1), 0px 2px 0px 0px #E4A50C",
        "gold-reverse":
          "0px -1.5px 0px 0px #FFDA63 inset, 0px -6px 9px -4px rgba(0, 0, 0, 0.1), 0px -2px 0px 0px #E4A50C",
        "deposit-button":
          "0px 1.5px 0px 0px #9DEB6D inset, 0px 6px 9px -4px rgba(0, 0, 0, 0.1), 0px 2px 0px 0px #51D600",
        "deposit-reverse":
          "0px -1.5px 0px 0px #9DEB6D inset, 0px -6px 9px -4px rgba(0, 0, 0, 0.1), 0px -2px 0px 0px #51D600",
        crate: "0px 1px 4px 0px rgba(0, 0, 0, 0.15)",
        "bait-card": "0px 5px 0px 0px #D32F2F, 0px 10px 8.7px 0px #00000040",
        "dark-card": "0px 5px 0px 0px #14181F, 0px 10px 8.7px 0px #00000040",
        "white-card": "0px 5px 0px 0px #A3A3A3, 0px 10px 8.7px 0px #00000040",
        "gold-card": "0px 5px 0px 0px #F6BC00, 0px 10px 8.7px 0px #00000040",
        "dark-card-tile": "0px 1.5px 0px 0px #1B1F28",
        "white-card-tile": "0px 1.5px 0px 0px #A3A3A3",
        "gold-card-tile": "0px 1.5px 0px 0px #F6BC00",
        "bait-card-tile": "0px 1.5px 0px 0px #D32F2F",
        "search-bar": "0px 3px 4px 2px rgba(0, 0, 0, 0.15)",
        "card-counter": "inset 0px 3px 0px #191B24",
        "gold-glow": "0px 0px 10px 0px rgba(255, 201, 26, 0.5)",
        neutral: "0px 1px 4px rgba(0, 0, 0, 0.15)",
        "top-three":
          "0px 2px 0px #1B1E28, 0px 6px 9px -4px rgba(0, 0, 0, 0.13), inset 0px 1.5px 0px #272C3A",
        "lb-entries": "0px 2px 0px #1B1E28, inset 0px 1.5px 0px #272C3A",
        "affiliate-icon": "inset 0px 0.5px 0px rgba(255, 255, 255, 0.25)",
        "green-glow": "0 0 37spx 5px #58F67B50",
      },
      backgroundImage: {
        "icon-sprite": 'url("/assets/icons/icon-sprite.png")',
        "footer-logo": 'url("/assets/icons/footer-logo.svg")',
        "profile-banner":
          'url("https://cdn.csgold.bet/assets/v2/artworks/profile_banner.webp")',
        "maintenance-artwork":
          'url("https://cdn.csgold.bet/assets/v2/maintenance/maintenance-artwork.png")',
        "maintenance-bg":
          'url("https://cdn.csgold.bet/assets/v2/maintenance/bg.jpg")',
        "main-gradient":
          "linear-gradient(180deg, rgba(10, 10, 10, 0.85) 0%, rgba(8, 8, 8, 0.85) 100%)",
        "roulette-gradient":
          "linear-gradient(90deg, #11100F 0%, transparent 20%)",
        "gold-card": "linear-gradient(180deg, #FFC91A 0%, #FFC91A 100%)",
        "bait-card": "linear-gradient(180deg, #D32F2F 0%, #D32F2F 100%)",
        "white-card": "linear-gradient(180deg, #ffffff 0%, #ffffff 100%)",
        "dark-card": "linear-gradient(180deg, #212631 0%, #212631 100%)",
        "gold-stripe":
          "repeating-linear-gradient(-65deg, #F8D07C, #F8D07C 10px, #F5BE39 10px, #F5BE39 20px)",
        "gold-stripe-announcement":
          "repeating-linear-gradient(45deg, #F4B62010 0px, #0d0d0d 1px, #0d0d0d 5px)",
        "gold-stripe-rain":
          "repeating-linear-gradient(45deg, transparent 0px, transparent 2px, rgba(230, 162, 0, 0.07) 2px, rgba(230, 162, 0, 0.07) 3px)",
        "roulette-text-gradient":
          "radial-gradient(42.52% 107.21% at 50% 50%, rgba(0, 0, 0, 0.33) 0%, rgba(0, 0, 0, 0) 100%)",
        "roulette-text-gradient-secondary":
          "radial-gradient(42.52% 107.21% at 50% 50%, rgba(245, 190, 57, 0.19) 0%, rgba(245, 190, 57, 0) 100%)",
        "battle-item-card-gradient":
          "repeating-linear-gradient(45deg, #26253730 0px,#181726 1px,#181726 5px),#181726",
        "fade-to-background":
          "linear-gradient(180deg, rgba(19, 20, 27, 0) 0%, #121319 100%)",
        "white-fade-to-background":
          "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 50%, rgba(255, 255, 255, 0) 100%)",
        indicator:
          "linear-gradient(180deg, rgba(255, 239, 128, 0) 0%, #FFEF80 50%, rgba(255, 239, 128, 0) 100%)",
        "qr-secret":
          "linear-gradient(180deg, rgba(255, 201, 26, 0.15) 0%, rgba(17, 18, 24, 0.1) 100%)",
        "rewards-banner":
          "radial-gradient(49.83% 238.07% at 66.63% 238.07%, #4A526B 0%, #1B1E28 100%)",
        "affiliates-banner":
          "radial-gradient(59.3% 335.79% at 11.78% 357.36%, #4A526B 0%, #1B1E28 100%)",
        "landing-banner":
          "radial-gradient(93.42% 330.18% at 6.59% -35.69%, #606D94 0%, #1E222E 38%)",
        "affiliates-icon":
          "linear-gradient(137.12deg, #4E5262 0%, #2B3045 84.49%)",
        "battle-border-green": 'linear-gradient(to right, #71E42A 0%, transparent 10%, transparent 90%, #71E42A 100%)',
        "battle-border-yellow": 'linear-gradient(to right, #E4A50C 0%, transparent 10%, transparent 90%, #E4A50C 100%)',
        "battle-border-red": 'linear-gradient(to right, #FF4D4D 0%, transparent 10%, transparent 90%, #FF4D4D 100%)',

      },
      animation: {
        stripes: "stripes 1s linear infinite",
        hide: "hide 0.5s forwards",
        "play-sprite": "play-sprite 2s steps(120) infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "border-spin": "border-spin 1s  ease-out forwards",
        "border-spin-reverse": "border-spin-reverse 1s ease-out forwards",
      },
      keyframes: {
        "play-sprite": {
          "0%": {
            backgroundPosition: "0 0",
          },
          "100%": {
            backgroundPosition: "-19200px 0",
          },
        },
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "border-spin": {
          "0%": {
            opacity: 0,
            transform: "rotate(0deg)",
          },
          "5%": {
            opacity: 1,
          },
          "100%": {
            transform: "rotate(-180deg)",
            opacity: 1,
          },
        },
        "border-spin-reverse": {
          "0%": {
            opacity: 0,
            transform: "rotate(0deg)",
          },
          "5%": {
            opacity: 1,
          },
          "100%": {
            transform: "rotate(180deg)",
            opacity: 1,
          },
        },
      },
      gridTemplateColumns: {
        drops: "repeat(auto-fill, minmax(calc(9rem), 1fr))",
        "mobile-drops": "repeat(auto-fill, minmax(calc(5rem), 1fr))",
        "battle-cases": "repeat(auto-fill, minmax(10rem, 1fr))",
        "case-items": "repeat(auto-fill, minmax(19rem, 1fr))",
        "cases-page": "repeat(auto-fill, minmax(11rem, 1fr))",
        "item-cards-horizontal": "repeat(auto-fill, minmax(9rem, 1fr))",
        "landing-games": "repeat(auto-fill, minmax(10.75rem, 1fr))",
        "landing-grid": "0.4fr 1fr 0.4fr",
        "leaderboard-grid": "0.5fr 1fr 1fr 1fr",
        "battle-header": "auto 430px auto",
        "3x-auto": "auto auto auto",
        auto: "auto",
      },
      rarity: {
        purple: "#8F0FFF",
        blue: "#4060FF",
        orange: "#FF730F",
        gray: "#BFBFBF",
      },
      fontFamily: {
        "bebas-neue": "var(--font-bebas-neue)",
      },
      screens: {
        xs: "430px",
      },
    },
  },
  plugins: [
    require("tailwindcss-mixins"),
    require("tailwindcss-animate"),
    require("twglow"),
    function ({ addVariant }) {
      addVariant("last-odd", "&:nth-child(odd):last-child");
    },
    function({ addUtilities }) {
      const newUtilities = {
        '.text-countdown-small-shadow': {
          'color': '#FFC91A',
          'text-shadow': '0 2.5px 0px #B2810A, 0 -2.5px 0em #FFD753, 0 0 0.75em #FFD753',
        },
        '.text-countdown-big-shadow': {
          'color': '#FFC91A',
          'text-shadow': '0 8px 0px #B2810A, 0 -8px 0em #FFD753',
        },
        '.mask-right': {
          'mask-image': 'linear-gradient(to right, black, black 80%, transparent 100%)'
        }
      }
      addUtilities(newUtilities)
    }
  ],
};
