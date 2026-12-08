import { IUser } from './user.model';

export const USERDATA: IUser[] = [
  {
    firstName: 'bill',
    lastName: 'gates',
    dob: new Date('Dec 21, 1965'),
    company: 'Microsoft Inc',
    isWorking: true,
    income: 100,
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0S2Al1ZK-vem8kOtOkTH67NEpfczw5KACL3EuYlD6ZLSU8K9CPSr3w69&s=10',
    votes: 120,
    comments: [
      { stars: 4, body: 'I like it 👍', author: 'test@test' },
      { stars: 2, body: 'Just for fun', author: 'xyz@test' },
      { stars: 5, body: 'sky is your oyster', author: 'abc@test' },
    ],
  },
  {
    firstName: 'steve',
    lastName: 'jobs',
    dob: new Date('Jan 1, 1965'),
    company: 'Apple Inc',
    isWorking: false,
    income: 0,
    avatar:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Steve_Jobs_Headshot_2010_%28cropped_6%29.jpg/250px-Steve_Jobs_Headshot_2010_%28cropped_6%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
    votes: 190,
    comments: [{ stars: 5, body: 'Love ❤️ your work', author: 'abc@test' }],
  },
  {
    firstName: 'tim b.',
    lastName: 'lee',
    dob: new Date('Aug 3, 1965'),
    company: 'World Wide Web',
    isWorking: true,
    income: 80,
    avatar: 'https://cdn.britannica.com/94/123894-050-53EC378E/Tim-Berners-Lee-2005.jpg',
    votes: 90,
    comments: [],
  },
];
