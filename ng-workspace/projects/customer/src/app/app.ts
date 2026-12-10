import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Users } from './components/users/users';
import { PipeDemo } from './demo/pipe/pipe-demo/pipe-demo';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { CompA } from './demo/services/comp-a/comp-a';
import { CompB } from './demo/services/comp-b/comp-b';

@Component({
  selector: 'app-root',
  imports: [CompA, CompB, Users, FormsModule, CommonModule, PipeDemo, Login, Register],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
