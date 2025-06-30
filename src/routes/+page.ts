import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  const data = [
    {
      id: 1,
      question: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maxime, tempore.',
      answers: [
        'Quis architecto illo omnis.',
        'Repellendus officia vitae repudiandae vero delectus?',
        'Lorem, ipsum dolor sit amet consectetur adipisicing elit.'
      ] 
    },
    {
      id: 2,
      question: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non laborum possimus sunt necessitatibus earum atque?',
      answers: [
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem.',
        'Nemo enim ipsam voluptatem quia voluptas.',
        'Neque porro quisquam est, qui dolorem ipsum quia dolor.'
      ]
    },
    {
      id: 3,
      question: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
      answers: [
        'Numquam eaque reiciendis illo autem vero earum repudiandae nesciunt doloribus nam corporis.',
        'Quae minima iure laborum atque facere, culpa nemo voluptas voluptatem.',
        'Laudantium, necessitatibus error? Excepturi neque dolores incidunt sunt beatae ea eligendi explicabo magnam possimus.'
      ]
    }
  ];

  return {
    questions: data
  };
};
