import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInfo } from './user-info/user-info';
import { IUser } from '../../model/user.model';
import { UserImage } from './user-image/user-image';
import { USERDATA } from '../../model/mocks';
import { Comments } from './comments/comments';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  imports: [FormsModule, UserInfo, UserImage, Comments, CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
  // encapsulation : ViewEncapsulation.ShadowDom
})
export class Users implements OnInit, OnDestroy {
  users!: IUser[];

  ngOnInit(): void {
    this.users = USERDATA;
  }

  onMoreInfo(usr: IUser) {
    alert(`Mr. ${usr.firstName} is working with ${usr.company}.`);
  }

  ngOnDestroy(): void {
    this.users = [];
  }
}
