import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, count, delay, of, retry, tap, throwError, timer } from 'rxjs';

export const responseInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    tap((value) => console.log('[INTERCEPTOR] Response : ', value)),
    retry({
      count: 5,
      delay: (_, retryCount: number) => {
        const backOffMs = Math.pow(2, retryCount - 1) * 1000;
        return timer(backOffMs);
      },
    }),
    catchError((err) => {
      console.error('ERROR CAUGHT - ', err);
      return throwError(() => of(err));
    }),
  );
};
