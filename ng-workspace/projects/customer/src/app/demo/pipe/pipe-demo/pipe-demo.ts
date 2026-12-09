import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CountryCodePipe } from '../country-code-pipe';
import { ReversePipe } from '../reverse-pipe';
import { FilterPipe } from '../filter-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pipe-demo',
  imports: [FormsModule, CommonModule, CountryCodePipe, ReversePipe, FilterPipe],
  templateUrl: './pipe-demo.html',
  styleUrl: './pipe-demo.css',
})
export class PipeDemo {
  product = {
    title: 'iPhone 18',
    price: 3499,
    qty: 1234.56789,
    launchDate: new Date('Sept 11, 2026'),
    marketShare: 0.56,
    availableCountries: ['India', 'US', 'China', 'Korea'],
  };

  promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve('Data from remote server arrived'), 3000);
  });

  contactNumber = 9876543210;

  todoCollection = [
    { label: 'shopping', status: 'pending' },
    { label: 'planting', status: 'completed' },
    { label: 'insurance', status: 'pending' },
    { label: 'grocery', status: 'completed' },
  ];

  filteredStatus = '';

  addTodo() {
    this.todoCollection.push({ label: 'New Item', status: 'pending' });
    // this.todoCollection = [{ label: 'New Item', status: 'pending' }, ...this.todoCollection];
  }
}
