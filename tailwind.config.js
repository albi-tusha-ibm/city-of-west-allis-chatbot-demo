/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Authentic West Allis Apptegy Palette
        westallis: {
          teal: '#113b4c',       // Primary Dark Teal
          darkteal: '#0a2632',   // Deeper Teal for active states/footer
          lightteal: '#1c4f64',  // Hover Teal
          mint: '#21a179',       // Mint Green shortcuts / accents
          darkmint: '#1a8261',   // Mint hover
          lightmint: '#eef8f4',  // Mint tint background
          orange: '#e86a33',     // Action Orange
          darkorange: '#c8531f', // Orange hover
          lightorange: '#fdf1eb',// Orange tint background
          gray: '#5a6e78',       // Neutral text
          lightgray: '#f4f6f8',  // Background neutral
          border: '#dce3e7',     // Clean border
        },
        stallis: {
          navy: '#113b4c',
          blue: '#1c4f64',
          gold: '#e86a33',
          green: '#21a179',
        },
        wxo: {
          blue: '#0f62fe',
          darkblue: '#0043ce',
          cyan: '#11ebd5',
        },
        // IBM Carbon for watsonx Orchestrate
        carbon: {
          blue: '#0f62fe',
          darkblue: '#0043ce',
          gray100: '#161616',
          gray90: '#262626',
          gray80: '#393939',
          gray70: '#525252',
          gray60: '#6f6f6f',
          gray50: '#8d8d8d',
          gray20: '#d1d1d1',
          gray10: '#f4f4f4',
          white: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif'],
      },
    },
  },
  plugins: [],
}
