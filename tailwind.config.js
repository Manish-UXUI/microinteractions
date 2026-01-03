/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                void: '#000000',
                'void-surface': '#050505',
            },
            animation: {
                'spin-slow': 'spin 3s linear infinite',
                'spin-reverse': 'spin 3s linear infinite reverse',
            },
            backgroundImage: {
                'glass': 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
            }
        },
    },
    plugins: [],
}
