/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores Institucionais Oficiais - Recôncavo Prime
        terracota: {
          DEFAULT: '#A64B2A', // Argila Queimada - Cor primária de destaque (CTAs)
          light: '#C05F3B',
          dark: '#873B1F',
        },
        oliva: {
          DEFAULT: '#3D4035', // Verde Oliva Profundo (Xique-Xique) - Textos estruturais e sobriedade
          light: '#535748',
          dark: '#282B22',
        },
        areia: {
          DEFAULT: '#EBDDCB', // Sandy Beige - Neutro predominante de acolhimento e requinte
          light: '#F5ECE0',
          dark: '#DEC7AD',
        },
        ouro: {
          DEFAULT: '#C2A665', // Ouro Velho (Matte Gold) - Elemento de refinamento e exclusividade
          light: '#D4BD82',
          dark: '#A68B4B',
        },
        // Mapeamento Semântico
        brand: {
          primary: '#A64B2A',
          secondary: '#3D4035',
          background: '#EBDDCB',
          accent: '#C2A665',
        }
      },
      fontFamily: {
        // Títulos Principais (H1, H2, Seções de Luxo)
        heading: ['"Playfair Display"', 'Cinzel', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],

        // Textos de Apoio e Parágrafos (Body Text)
        body: ['Montserrat', 'Lato', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        lato: ['Lato', 'sans-serif'],
        sans: ['Montserrat', 'Lato', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'prime': '0 10px 30px -10px rgba(61, 64, 53, 0.15)',
        'prime-hover': '0 20px 40px -15px rgba(166, 75, 42, 0.25)',
      }
    },
  },
  plugins: [],
}
