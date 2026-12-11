import type { HandleClientError } from '@sveltejs/kit/hooks';
import { uuid } from '$lib/utils';

export const handleError: HandleClientError = ({ error }) => {
	const errorId = uuid();
	const message = error instanceof Error ? error.message : String(error ?? 'Internal Error');
	console.error(errorId, error);
	return {
		message: `${message} (${errorId})`
	};
};
