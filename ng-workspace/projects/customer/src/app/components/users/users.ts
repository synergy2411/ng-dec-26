import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInfo } from './user-info/user-info';
import { IUser } from '../../model/user.model';
import { UserImage } from './user-image/user-image';
import { USERDATA } from '../../model/mocks';

@Component({
  selector: 'app-users',
  imports: [FormsModule, UserInfo, UserImage],
  templateUrl: './users.html',
  styleUrl: './users.css',
  // encapsulation : ViewEncapsulation.ShadowDom
})
export class Users implements OnInit, OnDestroy {
  user!: IUser;

  ngOnInit(): void {
    this.user = USERDATA;
  }

  onMoreInfo(usr: IUser) {
    alert(`Mr. ${usr.firstName} is working with ${usr.company}.`);
  }

  ngOnDestroy(): void {
    this.user = {
      firstName: '',
      lastName: '',
      dob: new Date(),
      company: '',
      avatar: '',
      isWorking: false,
      income: 0,
      votes: 0,
    };
  }
}
