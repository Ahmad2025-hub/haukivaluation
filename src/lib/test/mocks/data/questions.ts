import type { Question } from '$lib/db/datastore';

export const questions: Question[] = [
	{
		cuid2: 'q1',
		content: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maxime, tempore.',
		answers: [
			{ cuid2: 'a11', content: 'Quis architecto illo omnis.' },
			{ cuid2: 'a12', content: 'Repellendus officia vitae repudiandae vero delectus?' }
		]
	},
	{
		cuid2: 'q2',
		content:
			'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non laborum possimus sunt necessitatibus earum atque?',
		answers: [
			{
				cuid2: 'a21',
				content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem.'
			},
			{ cuid2: 'a22', content: 'Nemo enim ipsam voluptatem quia voluptas.' },
			{ cuid2: 'a23', content: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.' },
			{ cuid2: 'a24', content: 'Neque porro quisquam est, qui dolorem ipsum quia dolor.' }
		]
	},
	{
		cuid2: 'q3',
		content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
		answers: [
			{
				cuid2: 'a31',
				content:
					'Numquam eaque reiciendis illo autem vero earum repudiandae nesciunt doloribus nam corporis.'
			},
			{
				cuid2: 'a32',
				content: 'Quae minima iure laborum atque facere, culpa nemo voluptas voluptatem.'
			},
			{
				cuid2: 'a33',
				content:
					'Laudantium, necessitatibus error? Excepturi neque dolores inccuid2unt sunt beatae ea eligendi explicabo magnam possimus.'
			}
		]
	}
];
