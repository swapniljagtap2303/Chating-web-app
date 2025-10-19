import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  setLoggedIn() {
    localStorage.setItem('loggedIn', 'true');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('loggedIn');
  }

  logout() {
    localStorage.removeItem('loggedIn');
  }
}
