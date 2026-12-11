import { HttpHeaders, HttpInterceptorFn } from '@angular/common/http';

export const loggerInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('[INTERCEPTOR] REQUEST : ', req);
  // const clonedReq = req.clone({
  //   headers: new HttpHeaders().set("Authorization", "BEARER TOKEN")
  // })
  return next(req);
};
