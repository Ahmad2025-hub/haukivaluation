export type Question = {
  cuid2: string,
  content: string,
  answers: Answer[]
}

export type Answer = {
    cuid2: string,
    content: string
}

export interface Datastore {
  get_questions(
    username: string,
    max_questions: number,
    max_answer_per_question: number
  ): Promise<Question[]>;

  submit_rating(
    username: string,
    question: Question,
    answer: Answer,
    score: number
  ): Promise<void>;
}
