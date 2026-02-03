import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
    build: {
        lib: {
            entry: resolve(__dirname, 'src/index.ts'),
            name: 'Tawt',
            fileName: 'tawt',
        },
        rollupOptions: {
            // external: [], // No external dependencies
            output: {
                globals: {
                    // No globals
                },
            },
        },
    },
    plugins: [
        dts({
            rollupTypes: false,
            tsconfigPath: './tsconfig.json',
        }),
    ],
    resolve: {
        alias: {
            'tawt': resolve(__dirname, 'src/index.ts'),
        },
    },
});
