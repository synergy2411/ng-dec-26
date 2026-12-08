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
  },
  {
    firstName: 'steve',
    lastName: 'jobs',
    dob: new Date('Jan 1, 1965'),
    company: 'Apple Inc',
    isWorking: false,
    income: 0,
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0S2Al1ZK-vem8kOtOkTH67NEpfczw5KACL3EuYlD6ZLSU8K9CPSr3w69&s=10',
    votes: 190,
  },
  {
    firstName: 'tim b.',
    lastName: 'lee',
    dob: new Date('Aug 3, 1965'),
    company: 'World Wide Web',
    isWorking: true,
    income: 80,
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0S2Al1ZK-vem8kOtOkTH67NEpfczw5KACL3EuYlD6ZLSU8K9CPSr3w69&s=10',
    votes: 90,
  },
];
