/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Базовые цвета
        primary: '#1a1a2e',
        secondary: '#16213e',
        accent: '#e94560',
        warning: '#f39c12',
        success: '#27ae60',

        // Типы карт
        audience: '#3498db',
        trigger: '#e74c3c',
        narrative: '#2ecc71',
        channel: '#f39c12',

        // Фракции
        state: '#34495e',
        corporate: '#d4af37',
        movement: '#e74c3c',
        intellectual: '#9b59b6',
      },
    },
  },
  plugins: [],
}
