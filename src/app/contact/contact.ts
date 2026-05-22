import { Component,inject } from '@angular/core';
import { Contacts } from '../contacts';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact { 
  contact = inject(Contacts);

  contactslist = this.contact.ContactsList;
}
