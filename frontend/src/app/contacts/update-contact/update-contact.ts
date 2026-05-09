import { CommonModule, isPlatformBrowser} from '@angular/common';

import { Component, Inject, OnInit, PLATFORM_ID} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { RouterLink, ActivatedRoute, Router} from '@angular/router';

import { Api } from '../../services/api';

@Component({
  selector: 'app-update-contact',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './update-contact.html',
  styleUrl: './update-contact.css',
})

export class UpdateContact implements OnInit {

  contactId: string = '';

  contact: any = {
    name: '',
    contact_no: ''
  };

  constructor( private route: ActivatedRoute, private api: Api, private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {

    this.contactId =
      this.route.snapshot.paramMap.get('id') || '';

    console.log('ROUTE ID:', this.contactId);

    if (isPlatformBrowser(this.platformId)) {

      const user = localStorage.getItem('user');

      if (user && user !== 'undefined') {

        const userData = JSON.parse(user);

        const userId = userData._id;

        this.loadContact(userId);
      }
    }
  }

  loadContact(userId: string) {

    this.api.getContact(userId).subscribe({

      next: (res: any) => {

        console.log('ALL CONTACTS:', res);

        this.contact = res.find(
          (c: any) => c._id == this.contactId
        );

        console.log('EDIT CONTACT:', this.contact);
      },

      error: (err: any) => {
        console.log(err);
      }
    });
  }

  updateContact() {

    this.api.updateContact(
      this.contactId,
      this.contact
    ).subscribe({

      next: () => {

        if (isPlatformBrowser(this.platformId)) {
          alert('Contact Updated ✅');
        }

        this.router.navigate(['/dashboard']);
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