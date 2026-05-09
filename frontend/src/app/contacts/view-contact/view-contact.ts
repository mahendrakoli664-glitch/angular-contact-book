import {ChangeDetectorRef, Component,Inject,OnInit,PLATFORM_ID} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-view-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './view-contact.html',
  styleUrl: './view-contact.css',
})

export class ViewContact implements OnInit {

  contactId: string = '';
  contact: any = null;

  constructor( private route: ActivatedRoute, private api: Api, private cd: ChangeDetectorRef, @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {

    setTimeout(() => {

      this.route.paramMap.subscribe(params => {

        this.contactId = params.get('id') || '';

        if (isPlatformBrowser(this.platformId)) {

          const user = localStorage.getItem('user');

          if (user && user !== 'undefined') {

            const userData = JSON.parse(user);

            const userId = userData._id;

            if (userId && this.contactId) {
              this.loadContact(userId);
            }
          }
        }
      });

    });
  }

  loadContact(userId: string) {

    this.api.getContact(userId).subscribe({

      next: (res: any) => {

        console.log("All Contacts:", res);

        this.contact = res.find(
          (c: any) => String(c._id) === String(this.contactId)
        );

        console.log("Selected Contact:", this.contact);

        this.cd.detectChanges();
      },

      error: (err: any) => {
        console.log(err);
      }
    });
  }
}