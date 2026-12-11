import adapter from '@sveltejs/adapter-static';

const dev = process.argv.includes('dev');
const basePath = process.env.BASE_PATH;
/** @type {'' | `/${string}`} */
const base = dev || !basePath?.startsWith('/') ? '' : /** @type {`/${string}`} */ (basePath);

/** @type {import('@sveltejs/kit/vite').Config} */
const config = {
	alias: {
		$lib: 'src/lib'
	},
	appDir: 'app', // Required as the default is _app
	paths: {
		base
	},
	adapter: adapter({
		fallback: 'index.html' // may differ from host to host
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
