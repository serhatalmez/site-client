# Multi-Site Theme System

This codebase supports multiple themed websites using environment variables and Tailwind CSS.

## Overview

The theme system allows you to run two different websites from the same codebase, each with its own color scheme:
- **Site A**: Gold/Yellow theme (default)
- **Site B**: Blue theme

## How It Works

1. **Theme Configuration** (`theme.config.js`): Defines all color schemes for both sites
2. **Tailwind Config** (`tailwind.config.js`): Reads the theme from environment and applies colors
3. **Environment Files**: Control which theme is active

## Available Themes

### Site A - Gold Theme
- Primary Color: Gold/Yellow (`#FFC91A`)
- Accent Color: Purple (`#6B39FF`)
- Use case: Default CSGOLD branding

### Site B - Blue Theme
- Primary Color: Blue (`#1AA8FF`)
- Accent Color: Light Blue (`#69D4FD`)
- Use case: Alternative branding

## Setup Instructions

### Option 1: Using Pre-configured Environment Files

For **Site A** (Gold Theme):
\`\`\`bash
cp .env.site-a .env
npm run dev
\`\`\`

For **Site B** (Blue Theme):
\`\`\`bash
cp .env.site-b .env
npm run dev
\`\`\`

### Option 2: Manual Configuration

Edit your `.env` file and set the theme:

\`\`\`env
# For Site A (Gold)
NEXT_PUBLIC_SITE_THEME=siteA

# For Site B (Blue)
NEXT_PUBLIC_SITE_THEME=siteB
\`\`\`

### Option 3: Run Multiple Sites Simultaneously

To run both sites at the same time on different ports:

**Terminal 1 - Site A (Gold):**
\`\`\`bash
cp .env.site-a .env
npm run dev
# Runs on http://localhost:3000
\`\`\`

**Terminal 2 - Site B (Blue):**
\`\`\`bash
cp .env.site-b .env.local
npm run dev -- -p 3001
# Runs on http://localhost:3001
\`\`\`

## Adding Custom Colors

To add or modify theme colors, boxShadows, backgroundImages, or sidebar configuration:

1. Open `theme.config.js`
2. Edit the color values, shadows, backgrounds, or sidebar items in the desired theme (siteA or siteB)
3. Restart your development server

### Customizing Colors

Example:
\`\`\`javascript
siteA: {
  colors: {
    primary: {
      DEFAULT: "#FFC91A", // Change this
      hover: "#E4A50C",
      light: "#FDD869",
    },
  },
}
\`\`\`

### Customizing Fonts

Each theme can use different font families:

\`\`\`javascript
siteA: {
  fonts: {
    primary: "euclid",    // Euclid Circular A (default)
    secondary: "bungee",  // Bungee
  },
}

siteB: {
  fonts: {
    primary: "hype1800",  // Hype 1800
    secondary: "bungee",  // Bungee
  },
}
\`\`\`

**Adding new fonts:**
1. Place font files in `src/assets/fonts/`
2. Add font definition in `src/app/layout.tsx` using `localFont()` or Google Fonts
3. Add CSS variable in layout body className
4. Update `tailwind.config.js` fontFamily section
5. Configure font in theme.config.js

**Note:** Hype 1800 font files are placeholders. Replace `Hype1800-Regular.woff2` and `Hype1800-Bold.woff2` with actual font files.

### Customizing Sidebar Menu Order

Each theme can have different sidebar menu items and ordering:

\`\`\`javascript
siteA: {
  sidebar: {
    games: [
      { id: "spin", href: "/spin", isGambling: true },
      { id: "cases", href: "/cases" },
      { id: "battles", href: "/battles" },
      { id: "mines", href: "/mines" },
      { id: "upgrader", href: "/upgrader" },
    ],
    platform: [
      { id: "affiliates", href: "/affiliates" },
      { id: "rewards", href: "/rewards" },
      // ... more items
    ],
    events: {
      showRaffleCard: true,
      raffleIcon: "https://example.com/icon.webp",
      raffleBackground: "https://example.com/bg.webp",
      raffleRoute: "/leaderboard?tab=raffle",
    },
  },
}
\`\`\`

**Available menu item IDs:**
- Games: `spin`, `cases`, `battles`, `mines`, `upgrader`
- Platform: `affiliates`, `rewards`, `leaderboard`, `vault`, `redeem_code`, `support`

Simply reorder the array items to change the menu order for each site!


## Adding New Themes

To add a third theme (e.g., Site C):

1. **Add theme to `theme.config.js`:**
\`\`\`javascript
const themes = {
  siteA: { ... },
  siteB: { ... },
  siteC: {
    name: "Site C - Green Theme",
    colors: {
      yellow: { ... }, // Define all required colors
      // ... other colors
    },
  },
};
\`\`\`

2. **Create `.env.site-c`:**
\`\`\`env
NEXT_PUBLIC_SITE_THEME=siteC
# ... other config
\`\`\`

3. **Restart the dev server**

## Theme-Aware Tailwind Classes

All standard Tailwind color classes work with the active theme:

\`\`\`jsx
<div className="bg-yellow-2 text-dark-1">
  This uses the active theme's yellow-2 and dark-1 colors
</div>

<button className="bg-purple-1 hover:bg-purple-2">
  Theme-aware button
</button>
\`\`\`

## Color Reference

Each theme defines these color groups:
- `yellow`: Primary brand color (1-4 variants)
- `dark`: Background colors (1-5 variants)
- `light`: Text and UI colors (1-5 variants)
- `red`: Error/danger colors (1-4 variants)
- `green`: Success colors (1-4 variants)
- `purple`: Accent colors (1-2 variants)

## Build for Production

When building for production, ensure the correct `.env` is set:

\`\`\`bash
# Build Site A
cp .env.site-a .env
npm run build

# Build Site B
cp .env.site-b .env
npm run build
\`\`\`

## Deployment

For separate deployments:

1. **Site A Deployment:**
   - Set environment variable: `NEXT_PUBLIC_SITE_THEME=siteA`
   - Deploy to your hosting provider

2. **Site B Deployment:**
   - Set environment variable: `NEXT_PUBLIC_SITE_THEME=siteB`
   - Deploy to a different domain or subdomain

## Troubleshooting

**Colors not updating after changing theme:**
- Restart the development server
- Clear `.next` cache: `rm -rf .next` (or `Remove-Item .next -Recurse` on Windows)

**Build failing:**
- Ensure `theme.config.js` is not in `.gitignore`
- Verify `NEXT_PUBLIC_SITE_THEME` is set in your environment

**Both sites showing same colors:**
- Check that `NEXT_PUBLIC_SITE_THEME` is different in each environment
- Verify the environment variable is prefixed with `NEXT_PUBLIC_`

## Notes

- Environment variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Theme changes require a server restart to take effect
- The default theme is `siteA` if no theme is specified
- All existing components will automatically use the theme colors
