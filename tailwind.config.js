/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0, 0%, 98%)',
        accent: 'hsl(260, 79%, 65%)',
        primary: 'hsl(142, 76%, 46%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(0, 0%, 15%)',
        'text-secondary': 'hsl(0, 0%, 45%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0,0,0,0.08)',
        'modal': '0 12px 32px rgba(0,0,0,0.12)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slideUp': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}