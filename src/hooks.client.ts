import type { HandleFetch } from '@sveltejs/kit/hooks';
import { page } from '$app/state';

/**
 * Client-side hook to automatically inject CSRF token into fetch requests
 */
export const handleFetch: HandleFetch = async ({ request, fetch }) => {
	// Get CSRF token from page state
	const csrfToken = page.data?.csrfToken;

	// Only add CSRF token for state-changing methods to same-origin requests
	if (
		csrfToken &&
		request.method &&
		!['GET', 'HEAD', 'OPTIONS'].includes(request.method) &&
		new URL(request.url).origin === window.location.origin
	) {
		// Create new request with CSRF token header (Request headers are read-only)
		const headers = new Headers(request.headers);
		headers.set('x-csrf-token', csrfToken);

		request = new Request(request, { headers });
	}

	return fetch(request);
};
