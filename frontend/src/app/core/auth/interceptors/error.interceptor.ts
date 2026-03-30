import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../../../shared/services/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      switch (err.status) {
        case 401:
          toast.error('Session expired. Please login again.');
          router.navigate(['/auth/login']);
          break;
        case 403:
          toast.error('Access denied. You do not have permission.');
          break;
        case 404:
          toast.error('Resource not found.');
          break;
        case 0:
          toast.error('Unable to connect to server.');
          break;
        default:
          if (err.status >= 500) {
            toast.error('Server error. Please try again later.');
          }
      }
      return throwError(() => err);
    })
  );
};
