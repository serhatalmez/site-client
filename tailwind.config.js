/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: true,
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        yellow: {
          1: "#FDD869",
          2: "#FFC91A",
          3: "#E4A50C",
          4: "#4A3D13",
        },
        dark: {
          1: "#202430",
          2: "#181A22",
          3: "#15171E",
          4: "#13141B",
        },
        light: {
          1: "#FFFFFF",
          2: "#9DA6C0",
          3: "#707689",
          4: "#5A6071",
          5: "#313643",
        },
        red: {
          1: "#FF7676",
          2: "#FF4D4D",
          3: "#B14141",
          4: "#4A1E20",
        },
        green: {
          1: "#58F67B",
          2: "#71E42A",
          3: "#51D600",
          4: "#21482C",
        },
        purple: {
          1: "#6B39FF",
          2: "#9C7BFF",
        },
        "gold-light": "#FFD94A",
        "gold-light-1": "#F5BE39",
        "light-blue": "#51A8FF",
        "gray-light": "#1D1E25",
        "gray-light-1": "#1E222E",
        "white-dark": "#CED1D8",
        foreground: "#838593",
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
        "secondary-500": "#13151B",
        "secondary-b": "#171921",
        "modal-b": "#1D202A",
        "gray-extra-light": "#5A6071",
        "white-dark": "#CED1D8",
        foreground: "#838593",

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
        // PRIMARY BUTTON
        "buttons-primary-default":
          "0px 1px 0px 0px rgba(253, 216, 105, 1) inset, 0px 2px 0px 0px rgba(228, 165, 12, 1)",
        "buttons-primary-hover":
          "0px 1px 0px 0px rgba(253, 216, 105, 1) inset, 0px 2px 0px 0px rgba(218, 172, 62, 1)",
        "buttons-primary-active":
          "0px 1px 0px 0px rgba(253, 216, 105, 1) inset",
        // SECONDARY BUTTON
        "buttons-secondary-default":
          "0px 1px 0px 0px rgba(39, 44, 58, 1) inset",
        "buttons-secondary-hover": "0px 1px 0px 0px rgba(46, 52, 70, 1) inset",
        "buttons-secondary-active": "0px 1px 0px 0px rgba(46, 52, 70, 1) inset",
        // RED BUTTON
        "buttons-red-default":
          "0px 1px 0px 0px rgba(255, 118, 118, 1) inset, 0px 2px 0px 0px rgba(177, 65, 65, 1)",
        "buttons-red-hover":
          "0px 1px 0px 0px rgba(255, 140, 140, 1) inset, 0px 2px 0px 0px rgba(211, 81, 81, 1)",
        "buttons-red-active": "0px 1px 0px 0px rgba(255, 140, 140, 1 inset",
        // GREEN BUTTON
        "buttons-green-default":
          "0px 1px 0px 0px rgba(88, 246, 123, 1) inset, 0px 2px 0px 0px rgba(81, 214, 0, 1)",
        "buttons-green-hover":
          "0px 1px 0px 0px rgba(88, 246, 123, 1) inset, 0px 2px 0px 0px rgba(72, 187, 68, 1)",
        "buttons-green-active": "0px 1px 0px 0px rgba(88, 246, 123, 1) inset",
        // SWITCH DEFAULT
        "switch-default":
          "0px 1.2px 0px 0px #444958, 0px 0.6px 0px 0px #7D859E inset",
        "switch-primary":
          "0px 0px 6px 0px rgba(255, 201, 26, 0.40), 0px 1.2px 0px 0px #E4A50C, 0px 0.6px 0px 0px #FDD869 inset",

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
        "dark-4":
          "0px 1.5px 0px 0px #1B1F28 inset, 0px 6px 9px -4px rgba(0, 0, 0, 0.1), 0px 2px 0px 0px #1B1E28",
        "gray-reverse":
          "0px -1.5px 0px 0px #272C3A inset, 0px -6px 9px -4px rgba(0, 0, 0, 0.1), 0px -2px 0px 0px #1B1E28",
        "dark-2-box":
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
      dropShadow: {
        "item-shadow": "0px 13px 8px #00000075",
      },

      backgroundImage: {
        "maintenance-artwork":
          'url("https://cdn.csgold.bet/assets/v2/maintenance/maintenance-artwork.png")',
        "maintenance-bg":
          'url("https://cdn.csgold.bet/assets/v2/maintenance/bg.jpg")',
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
        "fade-to-background":
          "linear-gradient(180deg, rgba(19, 20, 27, 0) 0%, #121319 100%)",
        "white-fade-to-background":
          "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 50%, rgba(255, 255, 255, 0) 100%)",
        "qr-secret":
          "linear-gradient(180deg, rgba(255, 201, 26, 0.15) 0%, rgba(17, 18, 24, 0.1) 100%)",
        "affiliates-banner":
          "radial-gradient(59.3% 335.79% at 11.78% 357.36%, #4A526B 0%, #1B1E28 100%)",
        "landing-banner":
          "radial-gradient(93.42% 330.18% at 6.59% -35.69%, #606D94 0%, #1E222E 38%)",
        "affiliates-icon":
          "linear-gradient(137.12deg, #4E5262 0%, #2B3045 84.49%)",
        "battle-border-green":
          "linear-gradient(to right, #71E42A 0%, transparent 10%, transparent 90%, #71E42A 100%)",
        "battle-border-yellow":
          "linear-gradient(to right, #E4A50C 0%, transparent 10%, transparent 90%, #E4A50C 100%)",
        "battle-border-red":
          "linear-gradient(to right, #FF4D4D 0%, transparent 10%, transparent 90%, #FF4D4D 100%)",
        "spin-card-ct":
          "radial-gradient(192.92% 192.92% at -55.42% -98.33%, #657597 0%, #212631 100%)",
        "rain-popup-gold": "linear-gradient(0deg, #CB8A02 0%, #523C10 100%)",
        "spin-overlay":
          "linear-gradient(90deg, #13141B 0%, transparent 30%, transparent 70%, #13141B 100%)",
        "profile-progress":
          "repeating-linear-gradient(135deg, #ffffff33, #ffffff33 6px, transparent 6px, transparent 12px)",
      },
      animation: {
        hide: "hide 0.5s forwards",
        "play-sprite": "play-sprite 2s steps(120) infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "fade-out": "fade-out 0.3s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-in-bottom": "slide-in-bottom 0.3s ease-out",
        "balance-update": "balance-update 2.5s ease-in-out",
        reveal: "pulse 1s linear",
        "mines-pulse": "pulse 3s ease-out",
        "mines-reveal-tile-icon": "reveal-tile-icon .16s linear",
        "mines-tile-icon-pending": "tile-pending reveal-tile-icon .2s linear",
        "mines-icon-transition":
          "icon-transition 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "mines-icon-exit": "mines-icon-exit .125s ease-out forwards",
        "mines-tile-click": "tile-click .66s linear forwards",
      },
      keyframes: {
        "icon-transition": {
          "0%": { transform: "scale(.1)" },
          "100%": { transform: "scale(.9)" },
        },
        "mines-icon-exit": {
          "0%": { transform: "scale(.9)" },
          "70%": { transform: "scale(0.01)", filter: "opacity(0.05)" },
          "100%": {
            transform: "scale(0)",
            filter: "opacity(0.2) mix-blend-multiply",
          },
        },

        "tile-click": {
          "0%": { transform: "scale(1)", filter: "opacity(1)" },
          "10%": { transform: "scale(1.11)", filter: "opacity(1)" },
          "60%": { transform: "scale(1.09)", filter: "opacity(.8)" },
          "70%": { transform: "scale(1.05)", filter: "opacity(1)" },
          "85%": { transform: "scale(.9)", filter: "opacity(.2)" },
          "100%": { transform: "scale(.9)", filter: "opacity(1)" },
        },
        reveal: {
          "0%": { transform: "scale(1.15)", brightness: 1 },
          "20%": { transform: "scale(1.15)", brightness: 1 },
          "90%": { transform: "scale(1)", brightness: 1.3 },
          "100%": { transform: "scale(1)", brightness: 1.2 },
        },
        "reveal-tile-icon": {
          "0%": { transform: "scale(0)", brightness: 1 },
          "80%": { transform: "scale(1)", brightness: 1 },
          "100%": { transform: "scale(1)", brightness: 1.2 },
        },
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
        "fade-in": {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },
        "fade-out": {
          "0%": {
            opacity: "1",
          },
          "100%": {
            opacity: "0",
          },
        },
        "slide-in-right": {
          "0%": {
            transform: "translateX(20%)",
            opacity: "0",
          },
          "100%": {
            transform: "translateX(0)",
            opacity: "1",
          },
        },
        "slide-in-bottom": {
          "0%": {
            transform: "translateY(20px)",
            opacity: "0",
          },
          "100%": {
            transform: "translateY(0)",
            opacity: "1",
          },
        },
        "balance-update": {
          "0%": {
            opacity: "0",
            scale: "0.5",
            transform: "translateY(-14px)",
          },
          "30%": {
            opacity: "1",
            scale: "1.05",
            transform: "translateY(32px)",
          },
          "50%": {
            opacity: "1",
            scale: "1.05",
            transform: "translateY(32px)",
          },
          "80%": {
            opacity: "1",
            scale: "1.05",
            transform: "translateY(32px)",
          },
          "100%": {
            opacity: "0",
            scale: "0.5",
            transform: "translateY(-14px)",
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
        "landing-grid": "0.4fr 1fr 0.4fr",
        "leaderboard-grid": "0.5fr 1fr 1fr 1fr",
        "3x-auto": "auto auto auto",
        auto: "auto",
      },
      screens: {
        xs: "430px",
        tablet: "768px",
        desktop: "1100px",
      },
      transitionTimingFunction: {
        "ultra-ease-in": "cubic-bezier(0,0,0.5,.5)",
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
    function ({ addUtilities }) {
      const newUtilities = {
        ".text-countdown-small-shadow": {
          color: "#FFC91A",
          "text-shadow":
            "0 2.5px 0px #B2810A, 0 -2.5px 0em #FFD753, 0 0 0.75em #FFD753",
        },
        ".text-countdown-big-shadow": {
          color: "#FFC91A",
          "text-shadow": "0 8px 0px #B2810A, 0 -8px 0em #FFD753",
        },
        ".mask-right": {
          "mask-image":
            "linear-gradient(to right, black, black 80%, transparent 100%)",
        },
        ".mask-down": {
          "mask-image":
            "linear-gradient(to bottom, black, black 10%, transparent 70%, transparent 100%)",
        },
      };
      addUtilities(newUtilities);
    },
  ],
};
