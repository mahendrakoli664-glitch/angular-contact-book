import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  formData = { name: '', email: '', password: '' };

  constructor(private api: Api, private router: Router) { }

  register() {
    this.api.register(this.formData).subscribe((res: any) => {
      console.log('registration response:', res)
      alert('Registration successful! Please Log in')
      this.router.navigate(['/login']);
    });
  }
}
