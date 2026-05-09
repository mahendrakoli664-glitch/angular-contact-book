import { Component, PLATFORM_ID, OnInit, Inject, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {

  userName: string = '';
  userEmail: string = '';
  userId: string = '';

  private storageListener: any;

  constructor( private api: Api, private router: Router, @Inject(PLATFORM_ID) private platformId: Object ) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      this.loadUser();

      this.storageListener = () => {
        this.loadUser();
      };

      window.addEventListener('storage', this.storageListener);
    }
  }

  loadUser() {

    if (isPlatformBrowser(this.platformId)) {

      const user = localStorage.getItem('user');

      if (user && user !== 'undefined') {

        const userData = JSON.parse(user);

        this.userName = userData.name;
        this.userEmail = userData.email;
        this.userId = userData._id;
      }
    }
  }

  deleteAccount() {

    if (confirm('Are you sure? This will delete all your data!')) {

      this.api.deleteUser(this.userId).subscribe({

        next: () => {

          if (isPlatformBrowser(this.platformId)) {

            alert('Account Deleted');

            localStorage.clear();
          }

          this.router.navigate(['/']);
        },

        error: (err: any) => {

          console.log(err);

          if (isPlatformBrowser(this.platformId)) {
            alert('Delete Failed');
          }
        }
      });
    }
  }

  ngOnDestroy() {

    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('storage', this.storageListener);
    }
  }
}