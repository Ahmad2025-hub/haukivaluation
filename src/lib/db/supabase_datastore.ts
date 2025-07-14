import type { Answer, Question } from '$lib/db/datastore';
import type { Datastore } from '$lib/db/datastore';
import { Supabase } from '$lib/db/supabase';
import supabase from '@supabase/supabase-js';

export class SupabaseDatastore implements Datastore {
  private static instance: supabase.SupabaseClient | undefined;

  public static connect(url: string, key: string) {
    if (this.instance) return;
        
    Supabase.connect(url, key);
    this.instance = Supabase.getInstance();
  }

  private static getInstance(){
    if (!this.instance) {
			throw new Error('Error: SupabaseDatastore not connected!');
		}
    return this.instance;
  }

  async get_questions(
    username: string,
    max_questions: number,
    max_answer_per_question: number
  ): Promise<Question[]> {
    
    try {
      // supabase-function call
      const { data, error } = await SupabaseDatastore.getInstance()
        .rpc('get_questions_for_user', {
          p_user_name: username,
          p_max_questions: max_questions,
          p_max_answers_per_question: max_answer_per_question
      });

      if (error) {
        console.error('Error executing get_questions_for_user:', error);
        return [];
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
        question.answers.push( { cuid2: answerId, content: answerText } );
      });

      // change Map in Question[] Array
      return Array.from(questionsMap.values());

    } catch (error) {
      console.error('Error in get_questions:', error);
      return [];
    }
  }

  async submit_rating(
    username: string,
    question: Question,
    answer: Answer,
    score: number
  ): Promise<void> {
    // validation of parameters
    if (!username || !question || !answer || score === undefined || score === null) {
      throw new Error('All parameters (username, question, answer, score) are required');
    }

    if (score < 1 || score > 5) {
      throw new Error('Rating score must be an integer between 1 and 5');
    }

    // fetch userID
    const { data: user, error: userError } = await SupabaseDatastore.getInstance()
      .from('"User"')
      .select('cuid2')
      .eq('user_name', username)
      .single();

    if (userError) {
      throw new Error(`User lookup failed: ${userError.message}`);
    }
    if (!user) {
      throw new Error(`User not found: ${username}`);
    }

    // test for existing rating
    const { data: existingRating, error: ratingCheckError } = await SupabaseDatastore.getInstance()
      .from('"Rating"')
      .select('cuid2')
      .eq('user_cuid2', user.cuid2)
      .eq('answer_cuid2', answer.cuid2)
      .maybeSingle();

    if (ratingCheckError) {
      throw new Error(`Rating check failed: ${ratingCheckError.message}`);
    }
    if (existingRating) {
      throw new Error(`User ${username} has already rated answer ${answer.cuid2}`);
    }

    // safe new rating
    const { error: insertError } = await SupabaseDatastore.getInstance()
      .from('"Rating"')
      .insert({
        score: score,
        user_cuid2: user.cuid2,
        answer_cuid2: answer.cuid2,
        question_cuid2: question.cuid2
      });

    if (insertError) {
      throw new Error(`Rating submission failed: ${insertError.message}`);
    }
  }
}
