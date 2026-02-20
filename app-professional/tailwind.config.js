/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0075bb',
                    light: 'rgba(0, 117, 187, 0.1)',
                },
                background: {
                    light: '#E8E4D6',
                    dark: '#1a1a1a',
                },
                wedding: {
                    accent: '#0075bb',
                    card: '#ffeaea',
                    text: '#6b5e4c',
                }
            },
            fontFamily: {
                display: ['Plus Jakarta Sans', 'sans-serif'],
                sketch: ['Plus Jakarta Sans', 'sans-serif'],
                handwritten: ['Dancing Script', 'cursive'],
            },
        },
    },
    plugins: [],
}
