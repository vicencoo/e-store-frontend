/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '776px',
      md: '992px',
      lg: '1024px',
      xl: '1279px',
      xxl: '1560px',
    },

    container: {
      padding: {
        DEFAULT: '16px',
        sm: '16px',
        md: '30px',
        lg: '50px',
        xl: '70px',
        xxl: '140px',
      },
      center: true,
    },
    extend: {
      colors: {
        'body-white': '#f8fafc',
        'light-gray': '#909090',
        'black-banner': '#211C24',
        'dashboard-item': '#f7f6f6',
        'icon-bg-gray': '#F6F6F6',
        card: 'rgb(254, 252, 252)',
        'grey-lite': '#FBFBFB',
        'grey-text': '#64748b',
        'grey-text-2': '#8B8B8B',
        'categories-bg': '#EDEDED',
        gray: ' rgba(227, 227, 227, 1)',
        'ment-light': '#04FFF0',
        middle: '#324B50',
        'bg-blue': '#448086',
        'border-bottom': '#B5B5B5',
        'dark-gray': '#787878',
        'counter-border': '#D9D9D9',
        'cart-text': '#545454',
        'checkout-text': '#A2A3B1',
        'dark-blue': '#17183B',
      },
    },
  },
  plugins: [],
};
