import { page } from '@vitest/browser/context';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
	it('should render and allow interaction with login form', async () => {
		await render(Page, {
			data: { questions: [], loggedIn: false },
			form: null
		});

		const input = page.getByTestId('username-input');
		const button = page.getByRole('button', { name: 'Anmelden' });

		await expect.element(input).toBeInTheDocument();
		await expect.element(button).toBeInTheDocument();

		await input.fill('MaxMustermann');
		await expect(input).toHaveValue('MaxMustermann');

		await button.click();
	});
});
