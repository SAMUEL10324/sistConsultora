import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                sej: {
                    primary: '#0A2342',
                    accent: '#C9A144',
                    accentHover: '#B5903D',
                    highlight: '#0066FF',
                    surface: '#F9FAFB',
                }
            },
            boxShadow: {
                'card': '0 10px 30px -5px rgba(10, 35, 66, 0.08)',
            }
        },
    },

    plugins: [forms],
};
