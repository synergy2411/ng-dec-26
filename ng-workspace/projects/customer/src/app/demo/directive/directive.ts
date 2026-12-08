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
    color: '#111',
    fontSize: '1.5rem',
    backgroundColor: '#fff',
  };

  dynamicClass = {
    feature: true,
    'my-border': false,
  };

  todoCollection = [
    { label: 'shopping', status: 'pending' },
    { label: 'insurance', status: 'completed' },
    { label: 'planting', status: 'pending' },
  ];

  role = 'ADMIN';

  toggleClass() {
    this.dynamicClass.feature = !this.dynamicClass.feature;
    this.dynamicClass['my-border'] = !this.dynamicClass['my-border'];
  }
  onMouseEnter() {
    this.dynamicStyle.color = 'blue';
  }

  darkTheme() {
    this.dynamicStyle.backgroundColor = '#333';
    this.dynamicStyle.color = '#fff';
  }
  lightTheme() {
    this.dynamicStyle.backgroundColor = '#fff';
    this.dynamicStyle.color = '#333';
  }
}
