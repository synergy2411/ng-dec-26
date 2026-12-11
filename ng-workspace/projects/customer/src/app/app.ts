import { Component } from '@angular/core';
import { MainNavigation } from './layout/main-navigation/main-navigation';
import { RouterOutlet } from '@angular/router';
import { Heavy } from './demo/heavy/heavy';

@Component({
  selector: 'app-root',
  imports: [MainNavigation, RouterOutlet, Heavy],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation : ViewEncapsulation.None
  // providers: [Counter],
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
