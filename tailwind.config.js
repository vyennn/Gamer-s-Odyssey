import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/View/Resources/**/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter var', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: {
                    50: '#f0f9ff',
                    500: '#0EA5E9',
                    600: '#0284c7',
                    700: '#0369a1',
                },
                secondary: {
                    500: '#A855F7',
                    600: '#9333ea',
                },
                gaming: {
                    green: '#10B981',
                    dark: '#0F172A',
                    card: '#1E293B',
                }
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                glow: {
                    'from': { boxShadow: '0 0 10px #0EA5E9, 0 0 20px #0EA5E9' },
                    'to': { boxShadow: '0 0 20px #0EA5E9, 0 0 30px #A855F7' },
                },
            },
        },
    },

    plugins: [forms],
};