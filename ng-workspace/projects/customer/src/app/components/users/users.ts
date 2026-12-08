import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInfo } from './user-info/user-info';
import { IUser } from '../../model/user.model';
import { UserImage } from './user-image/user-image';

@Component({
  selector: 'app-users',
  imports: [FormsModule, UserInfo, UserImage],
  templateUrl: './users.html',
  styleUrl: './users.css',
  // encapsulation : ViewEncapsulation.ShadowDom
})
export class Users {
  user: IUser = {
    firstName: 'bill',
    lastName: 'gates',
    dob: new Date('Dec 21, 1965'),
    company: 'Microsoft Inc',
    isWorking: true,
    income: 100,
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0S2Al1ZK-vem8kOtOkTH67NEpfczw5KACL3EuYlD6ZLSU8K9CPSr3w69&s=10',
    votes: 120,
  };

  onMoreInfo(usr: IUser) {
    alert(`Mr. ${usr.firstName} is working with ${usr.company}.`);
  }
}
