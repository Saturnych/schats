import adapter from '@sveltejs/adapter-auto';

/** @type {import('@sveltejs/kit/vite').Config} */
const config = {
	alias: {
		$lib: 'src/lib'
	},
	adapter: adapter()
};

export default config;
