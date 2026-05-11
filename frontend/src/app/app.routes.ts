import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Register } from './auth/register/register';
import { Login } from './auth/login/login';
import { Dashboard } from './dashboard/dashboard';
import { AddContact } from './contacts/add-contact/add-contact';
import { ViewContact } from './contacts/view-contact/view-contact';
import { Profile } from './profile/profile';
import { UpdateContact } from './contacts/update-contact/update-contact';
import { RenderMode } from '@angular/ssr';


export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'dashboard',
        component: Dashboard
    },
    {
        path: 'add-contact',
        component: AddContact
    },
    {
        path: 'view-contact/:id',
        component: ViewContact
    },
    {
        path: 'edit-contact/:id',
        component: UpdateContact
    },
    {
        path: 'profile',
        component: Profile
    }
];
