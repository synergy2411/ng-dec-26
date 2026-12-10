import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Users } from './components/users/users';
import { PipeDemo } from './demo/pipe/pipe-demo/pipe-demo';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { CompA } from './demo/services/comp-a/comp-a';
import { CompB } from './demo/services/comp-b/comp-b';
import { Counter } from './demo/services/counter';
import { ObservableDemo } from './demo/observable-demo/observable-demo';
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
