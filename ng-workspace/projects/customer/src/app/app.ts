import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { Users } from './components/users/users';
import { ObservableDemo } from './demo/observable-demo/observable-demo';
import { PipeDemo } from './demo/pipe/pipe-demo/pipe-demo';
import { CompA } from './demo/services/comp-a/comp-a';
import { CompB } from './demo/services/comp-b/comp-b';
import { Todo } from './demo/services/todo/todo';

@Component({
  selector: 'app-root',
  imports: [
    ObservableDemo,
    Todo,
    CompA,
    CompB,
    Users,
    FormsModule,
    CommonModule,
    PipeDemo,
    Login,
    Register,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
  // providers: [Counter],
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
