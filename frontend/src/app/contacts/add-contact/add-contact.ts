import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-add-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-contact.html',
  styleUrl: './add-contact.css'
})

export class AddContact implements OnInit {

  userId: string = '';

  formData = {
    name: '',
    contact_no: ''
  };

  constructor( private api: Api, private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {

      const user = localStorage.getItem('user');

      if (user && user !== 'undefined') {

        try {

          const userData = JSON.parse(user);

          this.userId = userData._id || '';

        } catch (error) {

          console.log('Invalid localStorage data');

          localStorage.removeItem('user');
        }

      }

    }

  }

  // ADD CONTACT
  submitForm() {

    const payload = {
      ...this.formData,
      userId: this.userId
    };

    this.api.addContact(payload).subscribe({

      next: (res: any) => {

        console.log(res);

        if (isPlatformBrowser(this.platformId)) {
          alert('Contact Added Successfully');
        }

        // form reset
        this.formData = {
          name: '',
          contact_no: ''
        };

        // redirect dashboard
        this.router.navigate(['/dashboard']);
      },

      error: (err: any) => {

        console.log(err);

        if (isPlatformBrowser(this.platformId)) {
          alert('Failed to add contact');
        }

      }

    });

  }

}