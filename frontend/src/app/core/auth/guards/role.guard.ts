import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { TokenService } from '../services/token.service';

export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return () => {
    const tokenService = inject(TokenService);
    const router = inject(Router);
    const userRole = tokenService.userRole();

    if (allowedRoles.includes(userRole)) {
      return true;
    }
    router.navigate(['/403']);
    return false;
  };
};
