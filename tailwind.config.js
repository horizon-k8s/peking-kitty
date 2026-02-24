/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'chinese-red': '#C41E3A',
        'imperial-gold': '#D4AF37',
        'ink-black': '#1A1A1A',
        'rice-paper': '#FFF8F0',
        'charcoal': '#2D2D2D',
        'success': '#2E7D32',
        'warning': '#F9A825',
      },
      fontFamily: {
        'display-cn': ['"Noto Serif SC"', 'serif'],
        'display-en': ['"Playfair Display"', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'body-cn': ['"Noto Sans SC"', 'sans-serif'],
        'logo': ['"ZCOOL XiaoWei"', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
