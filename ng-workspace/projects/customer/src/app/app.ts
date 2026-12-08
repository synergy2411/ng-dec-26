import { Component, ViewEncapsulation } from '@angular/core';
import { Users } from './components/users/users';
import { Signal } from './demo/signal/signal';

@Component({
  selector: 'app-root',
  imports: [Users, Signal],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
})
export class App {}
