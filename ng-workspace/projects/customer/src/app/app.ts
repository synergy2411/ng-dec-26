import { Component, ViewEncapsulation } from '@angular/core';
import { Users } from './components/users/users';

@Component({
  selector: 'app-root',
  imports: [Users],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
})
export class App {

}
