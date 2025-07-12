import { writable } from 'svelte/store';
import { generateCuid } from '$lib/utils/id';

export type Rating = {
  cuid2: string;
  questionIndex: number;
  answerIndex: number;
  userId: string;
  userName: string;
  choice: string;
  createdAt: string;
};

function createRatings() {
  let initial: Rating[] = [];

  if (typeof localStorage !== 'undefined') {
    const stored = localStorage.getItem('ratings');
    initial = stored ? JSON.parse(stored) : [];
  }

  const { subscribe, set, update } = writable<Rating[]>(initial);

  return {
    subscribe,
    fetchAll: () => {
      console.log('fetchAll() → currently dummy, nothing to load');
      // hier könntest du initiale Daten nochmal laden, falls nötig
    },
    add: (rating: Omit<Rating, 'cuid2' | 'createdAt'>) => {
      const newRating: Rating = {
        ...rating,
        cuid2: generateCuid(),
        createdAt: new Date().toISOString(),
      };

      update((ratings) => {
        const updated = [...ratings, newRating];

        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('ratings', JSON.stringify(updated));
        }

        return updated;
      });
    },
    reset: () => {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('ratings');
      }
      set([]);
    }
  };
}

export const ratings = createRatings();
