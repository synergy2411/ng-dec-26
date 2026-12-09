import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'countryCode',
})
export class CountryCodePipe implements PipeTransform {
  transform(value: unknown, code: string = ''): unknown {
    switch (code) {
      case 'USA':
        return '+1 ' + value;
      case 'SIG':
        return '+65 ' + value;
      case 'AUS':
        return '+32 ' + value;
      case 'IND':
        return '+91 ' + value;
      default:
        return '+91 ' + value;
    }
  }
}
