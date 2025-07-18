import { page } from '@vitest/browser/context';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

import { questions } from '$lib/test/mocks/data/questions';

describe('/+page.svelte', () => {
	beforeEach(() => {
		vi.clearAllMocks();

		render(Page, {
			data: { questions: [], loggedIn: false },
			form: null
		});
	});

	it('should render and allow interaction with login form', async () => {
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

	it('base page should render', async () => {
		await expect.element(page.getByText('HauKIvaluation')).toBeInTheDocument();
	});

	it('should render questions and answers', async () => {
		const qs = page.getByTestId('haukivaluation-question-card');

		for (const question of questions) {
			await expect
				.element(
					qs.filter({
						has: page.getByText(question.content)
					})
				)
				.toBeInTheDocument();

			for (const answer of question.answers) {
				await expect
					.element(
						qs.filter({
							has: page.getByText(answer.content)
						})
					)
					.toBeInTheDocument();
			}
		}
	});

	it('should render submit button', async () => {
		await expect
			.element(page.getByRole('button').filter({ hasText: 'Bewertung einreichen' }))
			.toBeInTheDocument();
	});

	it('should submit ratings', async () => {
		const submitButton = page.getByRole('button', { name: 'Bewertung einreichen' });
		await expect(submitButton).toBeDisabled();

		const ratings = page.getByRole('textbox', { name: 'ratings' });
		await expect(ratings).toHaveValue(
			JSON.stringify([
				['a11', -1],
				['a12', -1],
				['a21', -1]
			])
		);

		await expect(submitButton).toBeEnabled();
		await submitButton.click();

		await expect(submitButton).toBeDisabled();
		await expect(ratings).toHaveValue(
			JSON.stringify([
				['a11', 11],
				['a12', 11],
				['a21', -1]
			])
		);
	});
});
