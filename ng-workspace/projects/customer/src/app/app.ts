import { Component } from '@angular/core';
import { MainNavigation } from './layout/main-navigation/main-navigation';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [MainNavigation, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
  // providers: [Counter],
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
