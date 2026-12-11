import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import mkcert from 'vite-plugin-mkcert';
import autoConfig from './svelte.config.auto.js';
import staticConfig from './svelte.config.static.js';
import vercelConfig from './svelte.config.vercel.js';

const adapter = process.env.ADAPTER ?? 'static';
const kitConfig =
	adapter === 'vercel' ? vercelConfig : adapter === 'auto' ? autoConfig : staticConfig;

export default defineConfig({
	plugins: [
		mkcert(),
		sveltekit({
			preprocess: vitePreprocess(),
			...kitConfig
		})
	],
	server: {
		fs: {
			allow: ['..']
		}
	}
});
