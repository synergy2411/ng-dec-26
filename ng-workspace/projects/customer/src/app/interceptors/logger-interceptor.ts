import { HttpInterceptorFn } from '@angular/common/http';

export const loggerInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('[INTERCEPTOR] REQUEST : ', req);
  return next(req);
};
