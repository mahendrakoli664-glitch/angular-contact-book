import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient){}

  // Auth
  register(data:any){
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  login(data:any){
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  // contacts
  addContact(data:any){
    return this.http.post(`${this.baseUrl}/contacts/add`, data);
  }

  getContact(id:any){
    return this.http.get(`${this.baseUrl}/contacts/view/${id}`);
  }

  updateContact(id:any, data:any){
    return this.http.post(`${this.baseUrl}/contacts/update/${id}`, data);
  }

  deleteContact(id:any){
    return this.http.get(`${this.baseUrl}/contacts/delete/${id}`);
  }

  // Account
  updateUser(id:any, data:any){
    return this.http.post(`${this.baseUrl}/users/update/${id}`, data);
  }

  deleteUser(id:any){
    return this.http.get(`${this.baseUrl}/users/delete/${id}`);
  }
}
