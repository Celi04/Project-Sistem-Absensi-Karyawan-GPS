import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';
import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './vendor/laravel/jetstream/**/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                riau: {
                    50: '#F6F9EE',
                    100: '#EEF6D9',
                    200: '#DFEFB7',
                    500: '#93A52C'
                },
                brand: {
                    DEFAULT: '#8B9A2E',
                    dark: '#6F7D26',
                    light: '#CFCF8A'
                },
                accent: '#E6A24F',
                neutral: {
                    bg: '#FFFBF6',
                    muted: '#6B7280'
                },
                olive: '#8B9A2E'
            },
            fontFamily: {
                sans: ['Inter', 'Figtree', ...defaultTheme.fontFamily.sans],
            },
        },

    },

    plugins: [forms, typography],
};
