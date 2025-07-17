import { page } from '@vitest/browser/context';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

import { questions } from '$lib/test/mocks/data/questions';

describe('/+page.svelte', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('should render and allow interaction with login form', async () => {
		render(Page, {
			data: { questions: [], loggedIn: false },
			form: null
		});

		const input = page.getByTestId('username-input');
		await expect.element(input).toBeInTheDocument();

		const button = page.getByRole('button', { name: 'Anmelden' });
		await expect.element(button).toBeInTheDocument();

		await input.fill('MaxMustermann');
		expect(input).toHaveValue('MaxMustermann');

		await button.click();
	});

	it('logout should be in document when logged in', async () => {
		render(Page, {
			data: { questions: [], loggedIn: true, user: { user_name: 'MaxMustermann' } },
			form: null
		});

		const input = page.getByTestId('username-input');
		await expect.element(input).not.toBeInTheDocument();

		const button = page.getByRole('button', { name: 'Abmelden' });
		await expect.element(button).toBeInTheDocument();

		await button.click();
	});
});
