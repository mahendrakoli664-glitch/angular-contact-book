import {
  ChangeDetectorRef,
  Component,
  Inject,
  OnInit,
  PLATFORM_ID
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Api } from '../services/api';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard implements OnInit {

  userId: string = '';

  contactList: any[] = [];

  userName: string = '';
  userEmail: string = '';

  constructor(
    private cd: ChangeDetectorRef,
    private api: Api,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      const user = localStorage.getItem('user');

      if (user && user !== 'undefined') {

        try {

          const userData = JSON.parse(user);

          this.userId = userData._id || '';

          this.userName = userData.name || '';

          this.userEmail = userData.email || '';

          if (this.userId) {
            this.loadContacts();
          }

        } catch (error) {

          console.log('Invalid localStorage data');

          localStorage.removeItem('user');
        }
      }
    }
  }

  loadContacts() {

    this.api.getContact(this.userId).subscribe({

      next: (res: any) => {

        this.contactList = res || [];

        console.log(this.contactList);
        this.cd.detectChanges();
      },

      error: (err: any) => {

        console.log(err);
      }
    });
  }

  delete(id: any) {

    this.api.deleteContact(id).subscribe({

      next: () => {

        if (isPlatformBrowser(this.platformId)) {
          alert('Deleted');
        }

        this.loadContacts();
      },

      error: (err: any) => {

        console.log(err);
      }
    });
  }
}