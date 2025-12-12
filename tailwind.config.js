/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 8つの知能タイプのカラーパレット
        intelligence: {
          linguistic: '#3B82F6',      // 青 - 言語的知能
          logical: '#8B5CF6',         // 紫 - 論理数学的知能
          spatial: '#EC4899',         // ピンク - 空間的知能
          bodily: '#F97316',          // オレンジ - 身体運動的知能
          musical: '#EAB308',         // 黄 - 音楽的知能
          interpersonal: '#22C55E',   // 緑 - 対人的知能
          intrapersonal: '#14B8A6',   // ティール - 内省的知能
          naturalistic: '#84CC16',    // ライム - 博物的知能
        },
        // ブランドカラー
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Hiragino Sans', 'Meiryo', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
