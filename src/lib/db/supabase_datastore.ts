import { error } from '@sveltejs/kit';
import type { Answer, Question, RatingValue } from '$lib/db/datastore';
import type { Datastore } from '$lib/db/datastore';
import { Supabase } from '$lib/db/supabase';
import { createId } from '@paralleldrive/cuid2';
import supabase from '@supabase/supabase-js';

export class SupabaseDatastore implements Datastore {
	private client = Supabase.getInstance();
	private static instance: supabase.SupabaseClient | undefined;

	public static connect(url: string, key: string) {
		if (this.instance) return;

		Supabase.connect(url, key);
		this.instance = Supabase.getInstance();
	}

	private static getInstance() {
		if (!this.instance) {
			error(500, 'SupabaseDatastore not connected!');
		}
		return this.instance;
	}

	async get_questions(
		user_name: string,
		max_questions: number,
		max_answer_per_question: number
	): Promise<Question[]> {
		try {
			// supabase-function call
			const { data, error: err } = await SupabaseDatastore.getInstance().rpc(
				'get_questions_for_user',
				{
					p_user_name: user_name,
					p_max_questions: max_questions,
					p_max_answers_per_question: max_answer_per_question
				}
			);

			if (err) {
				error(500, `Error executing get_questions_for_user: ${err.message}`);
			}

			if (!data || data.length === 0) {
				return [];
			}

			// group data in question_cuid2
			const questionsMap = new Map<string, Question>();

			data.forEach((row: any) => {
				const questionId = row.question_cuid2;
				const questionText = row.question_text;
				const answerId = row.answer_cuid2;
				const answerText = row.answer_text;

				if (!questionsMap.has(questionId)) {
					questionsMap.set(questionId, {
						cuid2: questionId,
						content: questionText,
						answers: []
					});
				}

				const question = questionsMap.get(questionId)!;
				question.answers.push({ cuid2: answerId, content: answerText });
			});

			// change Map in Question[] Array
			return Array.from(questionsMap.values());
		} catch (err) {
			error(500, `Error in get_questions ${err}`);
		}
	}

	async submit_rating(
		user_name: string,
		answer_cuid2: Answer['cuid2'],
		score: RatingValue
	): Promise<void> {
		// validation of parameters
		if (!user_name || !answer_cuid2 || score === undefined || score === null) {
			error(400, 'All parameters (user_name, answer, score) are required');
		}

		if (!(score === -1 || score === 11)) {
			error(400, 'Rating score must be an integer between 1 and 5');
		}

		// fetch userID
		const { data: user, error: userError } = await SupabaseDatastore.getInstance()
			.from('evaluation_user')
			.select('cuid2')
			.eq('user_name', user_name)
			.single();

		if (userError || !user) {
			error(401, `User lookup failed: ${userError?.message}`);
		}

		// test for existing rating
		const { data: existingRating, error: ratingCheckError } =
			await SupabaseDatastore.getInstance()
				.from('rating')
				.select('cuid2')
				.eq('user_cuid2', user.cuid2)
				.eq('answer_cuid2', answer_cuid2)
				.maybeSingle();

		if (ratingCheckError) {
			error(400, `Rating check failed: ${ratingCheckError.message}`);
		}
		if (existingRating) {
			error(400, `User ${user_name} has already rated answer ${answer_cuid2}`);
		}

		// safe new rating
		const { error: insertError } = await SupabaseDatastore.getInstance().from('rating').insert({
			score,
			cuid2: createId(),
			user_cuid2: user.cuid2,
			answer_cuid2: answer_cuid2
		});

		if (insertError) {
			error(400, `Rating submission failed: ${insertError.message}`);
		}
	}

	async get_user_by_name(user_name: string) {
		console.log('DEBUG user_name:', user_name);

		const { data, error } = await this.client
			.from('evaluation_user')
			.select('*')
			.eq('user_name', user_name)
			.single();

		console.log('DEBUG result:', { data, error });

		if (error) {
			console.error('Supabase-Fehler:', error.message);
		}

		return data;
	}
}
