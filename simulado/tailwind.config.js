/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Cores do seu projeto original de Redes
                'enade-primary': '#1F4E78',
                'enade-secondary': '#2E75B6',
            }
        },
    },
    plugins: [],
}