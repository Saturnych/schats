import { defineEnvVars } from '@sveltejs/kit/env';

/** Keep unset variables optional so local and CI builds do not require every secret. */
const optionalString = (value: string | undefined) => value;

export const variables = defineEnvVars({
	PUBLIC_APP_NAME: { public: true, static: true, schema: optionalString },
	PUBLIC_APP_DOMAIN: { public: true, static: true, schema: optionalString },
	PUBLIC_SB_URL: { public: true, static: true, schema: optionalString },
	PUBLIC_SB_ANON_KEY: { public: true, static: true, schema: optionalString },
	PUBLIC_FILES_BASEPATH: { public: true, static: true, schema: optionalString },
	PUBLIC_FILES_BUCKET: { public: true, static: true, schema: optionalString },
	PUBLIC_FILES_CONTENT: { public: true, static: true, schema: optionalString },
	PUBLIC_SESSION_TTL: { public: true, static: true, schema: optionalString },
	PUBLIC_TOKEN_EXPIRES: { public: true, static: true, schema: optionalString },
	PUBLIC_TOKEN_EXPIRES_SEC: { public: true, static: true, schema: optionalString },
	PUBLIC_TELEGRAM_BOT_ID: { public: true, static: true, schema: optionalString },
	PUBLIC_TELEGRAM_BOT_KEY: { public: true, static: true, schema: optionalString },
	PRIVATE_ENCRYPT_KEY: { static: false, schema: optionalString },
	TELEGRAM_BOT_SECRET: { static: false, schema: optionalString },
	TELEGRAM_BOT_TOKEN: { static: false, schema: optionalString },
	TELEGRAM_BOT_NAME: { static: false, schema: optionalString },
	TELEGRAM_BOT_ADMINS: { static: false, schema: optionalString },
	TELEGRAM_BOT_WEBAPP: { static: false, schema: optionalString },
	TELEGRAM_BOT_SET_WEBHOOK: { static: false, schema: optionalString },
	TELEGRAM_BOT_REMOVE_WEBHOOK: { static: false, schema: optionalString },
	TELEGRAM_BOT_SEND_MESSAGE: { static: false, schema: optionalString }
});
