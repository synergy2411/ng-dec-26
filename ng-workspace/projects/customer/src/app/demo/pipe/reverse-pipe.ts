import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
})
export class ReversePipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]) {
    if (typeof value === 'string') {
      return value.split('').reverse().join('');
    } else {
      return 'Need string value to reverse';
    }
  }
}
