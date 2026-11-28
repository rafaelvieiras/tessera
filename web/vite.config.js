import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// The island is built as a single ES module and embedded in the Go binary by
// //go:embed. No CSS file is emitted on purpose: every rule of the editor lives
// in the stylesheet the page already inlines, so opening the editor never
// triggers a second stylesheet request.
export default defineConfig({
	plugins: [svelte()],
	build: {
		outDir: '../internal/assets/dist',
		emptyOutDir: true,
		target: 'es2020',
		minify: 'esbuild',
		cssCodeSplit: false,
		lib: {
			entry: 'src/main.js',
			formats: ['es'],
			fileName: () => 'editor.js'
		},
		rollupOptions: {
			output: {
				// One file means one request and one cache-busting hash.
				inlineDynamicImports: true,
				assetFileNames: 'editor.[ext]'
			}
		}
	}
});
