import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const isLoggedIn = true; // change later

  if (isLoggedIn) {
    return true;
  } else {
    alert('Access Denied! Please login.');
    router.navigate(['/login']);
    return false;
  }
};