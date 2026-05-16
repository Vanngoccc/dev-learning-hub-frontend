import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { App } from './app.js';

const authGuardDemo = () => {
  const router = inject(Router);
  const isLoggedIn = true; 

  if (!isLoggedIn) {
    alert('Guard báo động: Bạn chưa đăng nhập! Không thể vào trang Quiz.');
    router.navigate(['/']);
    return false;
  }
  return true;
};

export const routes: Routes = [
  { path: '', component: App },

  {
    path: 'quiz/:id',
    component: App,
    canActivate: [authGuardDemo]
  }
];
