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

export interface Datastore {
	get_questions(
		username: string,
		max_questions: number,
		max_answer_per_question: number
	): Promise<Question[]>;

	submit_rating(username: string, question: Question, answer: Answer, score: number): Promise<void>;
}
