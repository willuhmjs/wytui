import { vi } from 'vitest';

// Mock SvelteKit modules
vi.mock('$app/env', () => ({
	browser: true,
	dev: true,
	building: false,
	version: 'test',
}));

vi.mock('$app/navigation', () => ({
	goto: vi.fn(),
	invalidate: vi.fn(),
	invalidateAll: vi.fn(),
	preloadData: vi.fn(),
	preloadCode: vi.fn(),
	beforeNavigate: vi.fn(),
	afterNavigate: vi.fn(),
	disableScrollHandling: vi.fn(),
}));

vi.mock('$app/state', () => ({
	page: {
		url: new URL('http://localhost/'),
		params: {},
		data: {},
		state: {},
		status: 200,
		error: null,
		route: { id: null },
	},
	navigating: { from: null, to: null },
	updated: { check: () => false },
}));
