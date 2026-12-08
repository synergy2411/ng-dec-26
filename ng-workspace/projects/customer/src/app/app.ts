import { Component, ViewEncapsulation } from '@angular/core';
import { Users } from './components/users/users';
import { Signal } from './demo/signal/signal';
import { LifeCycle } from './demo/life-cycle/life-cycle';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Users, Signal, LifeCycle, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
