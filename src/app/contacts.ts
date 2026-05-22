import { Injectable } from '@angular/core';
import { email } from '@angular/forms/signals';

@Injectable({
  providedIn: 'root',
})
export class Contacts {
  contactslist = [
    'email: Millicentlindiwe9@gmail.com',
    'phone: 061 234 5678',
    'linkedin: https://www.linkedin.com/in/millicent-lindiwe-9a1b4b1b2/',
    'github: https://github.com/millicentmokgosi'
  ];

  get ContactsList() {
    return this.contactslist;
  }
}
