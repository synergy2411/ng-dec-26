import { Component, OnInit } from '@angular/core';
import { from, fromEvent, interval, of, Subscription, timer } from 'rxjs';

@Component({
  selector: 'app-observable-demo',
  imports: [],
  templateUrl: './observable-demo.html',
  styleUrl: './observable-demo.css',
})
export class ObservableDemo implements OnInit {
  interval$ = interval(1000);
  // interval$ = timer(5000, 1000);
  friends = ['Monica', 'Ross', 'Rachel', 'Joey'];
  from$ = from(this.friends);
  fromEvent$ = fromEvent(document, 'click');
  of$ = of('Hello World');

  unSub$!: Subscription;

  ngOnInit(): void {
    this.fromEvent$.subscribe(console.log);
  }

  onSubscribe() {
    this.of$.subscribe(console.log);
    this.from$.subscribe((data) => console.log('Friend : ', data));

    this.unSub$ = this.interval$.subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (err) => console.log(err),
      complete: () => console.log('[COMPLETED]'),
    });
  }

  onUnsubscribe() {
    this.unSub$.unsubscribe();
  }
}
