import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit/vite').Config} */
const config = {
	alias: {
		$lib: 'src/lib'
	},
	adapter: adapter({
		memory: 1024
	}),
	prerender: {
		handleHttpError: ({ message }) => {
			throw new Error(message);
		}
	},
	// Replaces the removed `csrf.checkOrigin: false` option.
	csrf: { trustedOrigins: ['*'] }
};

export default config;
