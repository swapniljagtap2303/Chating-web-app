import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
// import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username: string = '';
  password: string = '';

  constructor(private router: Router, private auth: AuthService) { }

  login() {
    if(this.username && this.password) {
      this.auth.setLoggedIn();
      this.router.navigate(['/chat']);
    } else {
      alert("Please enter username & password");
    }
  }
}
