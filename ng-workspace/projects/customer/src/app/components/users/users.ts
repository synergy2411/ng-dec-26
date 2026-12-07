import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
  // encapsulation : ViewEncapsulation.ShadowDom
})
export class Users {
  user = {
    firstName: "bill",
    lastName: "gates",
    dob: new Date("Dec 21, 1965"),
    company: "Microsoft Inc",
    isWorking: true,
    income: 100,
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0S2Al1ZK-vem8kOtOkTH67NEpfczw5KACL3EuYlD6ZLSU8K9CPSr3w69&s=10",
    votes : 120
  }

  onMoreInfo(userName : string, userCompany : string) {
    alert(`Mr. ${userName} is working with ${userCompany}.`)
  }
}
