import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                brand: {
                    primary: '#0d9488',
                    'primary-dark': '#00685f',
                    'primary-container': '#008378',
                    'on-primary': '#ffffff',
                    'on-primary-container': '#f4fffc',
                    'primary-fixed': '#89f5e7',
                    'primary-fixed-dim': '#6bd8cb',
                    
                    secondary: '#0f172a',
                    'secondary-light': '#565e74',
                    'secondary-container': '#dae2fd',
                    'on-secondary': '#ffffff',
                    'on-secondary-container': '#5c647a',
                    
                    background: '#f8f9ff',
                    'on-background': '#0b1c30',
                    
                    'surface-lowest': '#ffffff',
                    'surface-low': '#eff4ff',
                    'surface-container': '#e5eeff',
                    'surface-high': '#dce9ff',
                    'surface-highest': '#d3e4fe',
                    'surface-dim': '#cbdbf5',
                    'on-surface': '#0b1c30',
                    'on-surface-variant': '#3d4947',
                    
                    outline: '#6d7a77',
                    'outline-variant': '#bcc9c6',
                    
                    tertiary: '#924628',
                    'tertiary-container': '#b05e3d',
                    'on-tertiary': '#ffffff',
                    
                    error: '#ba1a1a',
                    'error-container': '#ffdad6',
                    'on-error': '#ffffff',
                }
            }
        },
    },

    plugins: [forms],
};
