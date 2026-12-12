import { Observable } from 'rxjs';
import {
  HttpEvent,
  HttpHandlerFn,
  HttpRequest
} from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from "@rtsee-sample/modules/auth";


export function authInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  const authService = inject(AuthService);

  const clone = request.clone({
    headers: request.headers
      .set('Access-Control-Allow-Credentials', 'true')
      .set('Authorization', `Bearer ${authService.rtseeAuth.token ?? ''}`),
    withCredentials: true,
    url: request.url
  });
  return next(clone);
}
