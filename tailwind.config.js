/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(142, 76%, 36%)",
        "primary-hover": "hsl(142, 76%, 28%)",
        accent: "hsl(262, 83%, 58%)",
        "accent-hover": "hsl(262, 83%, 48%)",
        bg: "hsl(222, 47%, 11%)",
        surface: "hsl(222, 47%, 15%)",
        "surface-hover": "hsl(222, 47%, 18%)",
        text: "hsl(210, 40%, 98%)",
        "text-muted": "hsl(215, 20%, 65%)",
        border: "hsl(222, 47%, 22%)",
        success: "hsl(142, 76%, 36%)",
        warning: "hsl(38, 92%, 50%)",
        danger: "hsl(0, 84%, 60%)",
        chart1: "hsl(142, 76%, 36%)",
        chart2: "hsl(262, 83%, 58%)",
        chart3: "hsl(198, 93%, 60%)"
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px"
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "20px",
        xl: "32px",
        xxl: "48px"
      },
      boxShadow: {
        card: "0 8px 24px hsla(222, 47%, 8%, 0.4)",
        "card-hover": "0 12px 32px hsla(222, 47%, 8%, 0.6)",
        glow: "0 0 24px hsla(142, 76%, 36%, 0.3)"
      },
      animation: {
        "pulse-slow": "pulse 1.5s ease-in-out infinite"
      }
    },
  },
  plugins: [],
}