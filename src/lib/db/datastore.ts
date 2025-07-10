export class Question {
  constructor(
    public id: string,
    public content: string,
    public answers: Answer[]
  ) {}
}

export class Answer {
  constructor(
    public id: string,
    public content: string
  ) {}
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