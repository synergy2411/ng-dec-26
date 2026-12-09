import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Users } from './components/users/users';

@Component({
  selector: 'app-root',
  imports: [Users, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
