import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CountryCodePipe } from '../country-code-pipe';

@Component({
  selector: 'app-pipe-demo',
  imports: [CommonModule, CountryCodePipe],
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
}
