import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directive',
  imports: [CommonModule],
  templateUrl: './directive.html',
  styleUrl: './directive.css',
})
export class Directive {
  dynamicStyle = {
    color: 'green',
    fontSize: '1.5rem',
  };

  onMouseEnter() {
    this.dynamicStyle.color = 'blue';
  }
}
