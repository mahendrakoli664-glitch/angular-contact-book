import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  formData = { email: '', password: ''};

  constructor(private api: Api, private router: Router){}

  login() {
    this.api.login(this.formData).subscribe({

      next: (res: any) => {

        console.log(res);

        // user save
        localStorage.setItem(
          'user',
          JSON.stringify(res)
        );

        alert('Login Successful');

        this.router.navigate(['/dashboard']);
      },

      error: (err: any) => {

        console.log(err);

        alert('Login Failed');
      }
    });
  }
}


