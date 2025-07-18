export type Question = {
	cuid2: string;
	content: string;
	answers: Answer[];
};

export type Answer = {
	cuid2: string;
	content: string;
};

export const Rating = {
	NotUseful: -1,
	Useful: 11
} as const;

export type RatingKey = keyof typeof Rating;
export type RatingValue = (typeof Rating)[RatingKey];

export const RatingLabel: { [K in RatingValue]: string } = {
	[-1]: 'Unzureichend',
	11: 'Nützlich'
} as const;

export type User = {
	cuid2: string;
	user_name: string;
};

export interface Datastore {
	get_questions(
		user_name: string,
		max_questions: number,
		max_answer_per_question: number
	): Promise<Question[]>;

	submit_rating(
		user_name: string,
		answer_cuid2: Answer['cuid2'],
		score: RatingValue
	): Promise<void>;

	get_user_by_name(user_name: string): Promise<{ cuid2: string; user_name: string } | null>;
}
