import { Question } from '$lib/db/datastore';
import { Answer } from '$lib/db/datastore';
import type { Datastore } from '$lib/db/datastore';
import { Supabase } from '$lib/db/supabase';
import type { SupabaseClient } from '@supabase/supabase-js';

export class SupabaseDatastore implements Datastore {
  private static instance: SupabaseClient | undefined;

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
    
    // Benutzer-ID abrufen
    const { data: user, error: userError } = await SupabaseDatastore.getInstance()
      .from('"evaluation_user"')
      .select('cuid2')
      .eq('user_name', username)
      .single();

    if (userError || !user) {
      console.error('Error fetching user:', userError);
      return [];
    }
  
    const sql = `
      WITH user_rated AS (
        SELECT answer_cuid2
        FROM rating
        WHERE user_cuid2 = $1
      ),
      unrated AS (
        SELECT
          q.cuid2 AS question_cuid2,
          q.content AS question_text,
          a.cuid2 AS answer_cuid2,
          a.content AS answer_text,
          ROW_NUMBER() OVER (
            PARTITION BY q.cuid2
            ORDER BY a.created_at
          ) AS answer_rank
        FROM question q
        JOIN answer a ON a.question_cuid2 = q.cuid2
        LEFT JOIN user_rated ur ON ur.answer_cuid2 = a.cuid2
        WHERE ur.answer_cuid2 IS NULL
      ),
      limited_answers AS (
        SELECT *
        FROM unrated
        WHERE answer_rank <= $2
      ),
      questions_ranked AS (
        SELECT
          question_cuid2,
          question_text,
          ROW_NUMBER() OVER (ORDER BY question_cuid2) AS question_rank
        FROM limited_answers
        GROUP BY question_cuid2, question_text
      ),
      limited_questions AS (
        SELECT question_cuid2, question_text
        FROM questions_ranked
        WHERE question_rank <= $3
      )
      SELECT
        lq.question_cuid2,
        lq.question_text,
        la.answer_cuid2,
        la.answer_text
      FROM limited_questions lq
      JOIN limited_answers la ON la.question_cuid2 = lq.question_cuid2
      ORDER BY lq.question_cuid2, la.answer_rank;
    `;

    const { data, error } = await SupabaseDatastore.getInstance().rpc('execute_sql', {
      sql: sql,
      params: [user.cuid2, max_answer_per_question, max_questions]
    });

    if (error) {
      console.error('Error executing SQL:', error);
      return [];
    }

    const questionsMap = new Map<string, {
      id: string;
      content: string;
      answers: Answer[];
    }>();

    // Daten gruppieren nach question_cuid2
    data.forEach((row: any) => {
      const questionId = row.question_cuid2;
      const questionText = row.question_text;
      const answerId = row.answer_cuid2;
      const answerText = row.answer_text;

      if (!questionsMap.has(questionId)) {
        questionsMap.set(questionId, {
          id: questionId,
          content: questionText,
          answers: []
        });
      }

      const question = questionsMap.get(questionId)!;
      question.answers.push(new Answer(answerId, answerText));
    });

    // Map in Question[] Array umwandeln
    const questions = Array.from(questionsMap.values()).map(
      q => new Question(q.id, q.content, q.answers)
    );

    return questions;

  }


  async submit_rating(
    username: string,
    question: Question,
    answer: Answer,
    score: number
  ): Promise<void> {/*
    // Validierung der Eingabeparameter
    if (!username || !question || !answer || score === undefined || score === null) {
      throw new Error('All parameters (username, question, answer, score) are required');
    }

    if (score < 1 || score > 5) {
      throw new Error('Rating score must be an integer between 1 and 5');
    }

    // Benutzer-ID abrufen
    const { data: user, error: userError } = await supabase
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

    // Prüfen auf vorhandene Bewertung
    const { data: existingRating, error: ratingCheckError } = await supabase
      .from('"Rating"')
      .select('cuid2')
      .eq('user_cuid2', user.cuid2)
      .eq('answer_cuid2', answer.id)
      .maybeSingle();

    if (ratingCheckError) {
      throw new Error(`Rating check failed: ${ratingCheckError.message}`);
    }
    if (existingRating) {
      throw new Error(`User ${username} has already rated answer ${answer.id}`);
    }

    // Neue Bewertung speichern
    const { error: insertError } = await supabase
      .from('"Rating"')
      .insert({
        score: score,
        user_cuid2: user.cuid2,
        answer_cuid2: answer.id,
        question_cuid2: question.id
      });

    if (insertError) {
      throw new Error(`Rating submission failed: ${insertError.message}`);
    }

    console.log(`Rating submitted successfully: 
      User: ${username} (${user.cuid2})
      Question: ${question.id}
      Answer: ${answer.id}
      Score: ${score}`);
  */}
}