import { page } from '@vitest/browser/context';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
	it('should render login form with input and submit button', async () => {
		await render(Page, {
			data: { questions: [] },
			form: null
		});
	
		await expect.element(page.getByTestId('username-input')).toBeInTheDocument();
		await expect
			.element(page.getByRole('button', { name: 'Anmelden' }))
			.toBeInTheDocument();
	});
	
});
