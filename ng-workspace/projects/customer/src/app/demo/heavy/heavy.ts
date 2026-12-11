import { Component, OnInit, signal } from '@angular/core';
import { email, form, required, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-heavy',
  imports: [FormField],
  templateUrl: './heavy.html',
  styleUrl: './heavy.css',
})
export class Heavy implements OnInit {
  loginModel = signal({ email: '', password: '' });

  loginForm = form(this.loginModel, (path) => {
    (required(path.email, { message: 'Email is madatory' }),
      email(path.email, { message: 'Email format needed' }),
      required(path.password, { message: 'Password is madatory' }));
  });

  onSubmit(event: Event) {
    event.preventDefault();
    console.log(this.loginForm().value());
  }
  ngOnInit(): void {
    // const end = Date.now() + 500;
    // while (end >= Date.now()) {}
  }
}
