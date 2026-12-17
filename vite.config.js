import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
            ...(command === 'serve' ? { detectTls: 'sistconsultora.test' } : {}),
        }),
        react(),
    ],
}));