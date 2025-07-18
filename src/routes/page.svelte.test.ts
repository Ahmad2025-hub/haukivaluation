import { page } from '@vitest/browser/context';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';
import { actions } from './+page.server';

import { questions } from '$lib/test/mocks/data/questions';
import { Rating, type Answer } from '$lib/db/datastore';

describe('/+page.svelte', () => {
	// Create a mock for the datastore
	const submitRatingMock = vi.fn().mockResolvedValue(null);
	const mockDatastore = {
		submit_rating: submitRatingMock,
		get_questions: vi.fn().mockResolvedValue(questions)
	};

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

	it('base page should render', async () => {
		render(Page, {
			data: { questions: [], loggedIn: true, user: { user_name: 'test_user1' } },
			form: null
		});

		await expect.element(page.getByText('HauKIvaluation')).toBeInTheDocument();
	});

	it('should render questions and answers', async () => {
		render(Page, {
			data: { questions, loggedIn: true, user: { user_name: 'test_user1' } },
			form: null
		});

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
		render(Page, {
			data: { questions, loggedIn: true, user: { user_name: 'test_user1' } },
			form: null
		});

		await expect
			.element(page.getByRole('button').filter({ hasText: 'Bewertung einreichen' }))
			.toBeInTheDocument();
	});

	it('should submit ratings', async () => {
		render(Page, {
			data: { questions, loggedIn: true, user: { user_name: 'test_user1' } },
			form: null
		});

		const submitButton = page.getByRole('button', { name: 'Bewertung einreichen' });
		expect(submitButton).toBeInTheDocument();

		let answer = questions
			.find((q) => q.cuid2 === 'q1')
			?.answers.find((a) => a.cuid2 === 'a11');

		expect(answer).not.toBeNull();
		answer = answer as Answer;

		let answerParagraph = page.getByText(answer.content).query();
		expect(answerParagraph).not.toBeNull();
		answerParagraph = answerParagraph as HTMLParagraphElement;
		const container = answerParagraph.closest('div') as HTMLDivElement;

		const ratingButton = page
			.elementLocator(container)
			.getByRole('button', { name: 'Unzureichend' });
		expect(ratingButton).toBeInTheDocument();
		await ratingButton.click();

		// Submit the form which will capture the form data
		await submitButton.click();

		// directly extract the ratings value from the hidden input
		const ratingsInput = page.getByTestId('ratings_json').query() as HTMLInputElement;
		expect(ratingsInput).not.toBeNull();
		const ratingsValue = ratingsInput.value;
		expect(ratingsValue).not.toBeNull();

		// Create a mock FormData with the extracted ratings
		const formData = new FormData();
		formData.append('ratings', ratingsValue);

		// Create a mock request with the captured form data
		const request = {
			formData: () => Promise.resolve(formData)
		};

		const locals = {
			datastore: mockDatastore,
			user: { user_name: 'test_user1' }
		};

		// Call the actual action with the real data from the UI
		expect(
			await actions.submit_ratings({
				request,
				locals
			} as any)
		).toBeUndefined();

		// Now verify the datastore method was called correctly
		expect(submitRatingMock).toHaveBeenCalledTimes(1);
		expect(submitRatingMock).toHaveBeenCalledWith('test_user1', answer.cuid2, Rating.NotUseful);
	});
});
