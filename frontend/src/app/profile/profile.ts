import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})

export class Profile implements OnInit {

  userId: string = '';

  user: any = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private api: Api,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      const user = localStorage.getItem('user');

      if (user && user !== 'undefined') {

        const userData = JSON.parse(user);

        this.userId = userData._id;

        this.user.name = userData.name;
        this.user.email = userData.email;
      }
    }
  }

  updateUser() {

    this.api.updateUser(
      this.userId,
      this.user
    ).subscribe({

      next: (res: any) => {

        if (isPlatformBrowser(this.platformId)) {

          alert('Profile Updated ✅');

          // updated user save
          localStorage.setItem(
            'user',
            JSON.stringify(res)
          );
        }

        this.router.navigate(['/']);
      },

      error: (err: any) => {

        console.log(err);

        if (isPlatformBrowser(this.platformId)) {
          alert('Update Failed ❌');
        }
      }
    });
  }
}