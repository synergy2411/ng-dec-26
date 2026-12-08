import { IComment } from './comment.model';

export interface IUser {
  firstName: string;
  lastName: string;
  dob: Date;
  isWorking: boolean;
  income: number;
  votes: number;
  company: string;
  avatar: string;
  comments: IComment[];
}
