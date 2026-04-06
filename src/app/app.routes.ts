import { authGuard } from './auth-guard';
import { Profile } from './profile/profile';

export const routes = [
  { path: 'profile', component: Profile, canActivate: [authGuard] }
]; 