import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const isDev = mode !== 'production';

    return {
        plugins: [
            react({
                babel: {
                    plugins: isDev ? ['check-prop-types'] : [],
                },
            }),
        ],
        build: {
            outDir: 'build',
        },
        server: {
            proxy: {
                '/api': {
                    target: 'http://localhost:3001',
                    changeOrigin: true,
                    secure: false,
                },
            },
        },
    };
});
