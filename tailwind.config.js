export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        lavender: '#C8B6E2',
        plum: { DEFAULT: '#76558F', dark: '#5E4373' },
        blush: '#F4C6D7',
        petal: '#E7A3BD',
        ivory: '#FFFCFA',
        mist: '#F5F0FA',
        mauve: '#8E7B91',
        muted: '#665869',
        charcoal: '#29242D',
        softgray: '#E8E2E8',
        sage: '#A8B8A0',
        botanical: '#425B4A',
        ok: { DEFAULT: '#2F6B45', bg: '#E7F2EA' },
        danger: { DEFAULT: '#A8261B', bg: '#FCEBE9' },
        warn: { DEFAULT: '#8A5300', bg: '#FDF2DF' },
        info: { DEFAULT: '#3B5690', bg: '#EAF0FA' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        deco: ['"Akaya Kanadaka"', 'cursive'],
      },
    },
  },
};
