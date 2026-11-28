import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// Nothing exotic: no preprocessor features are used, but declaring the config
// keeps the plugin from warning on every build and leaves room for one.
export default {
	preprocess: vitePreprocess()
};
