import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Person } from '../../models/person';
import { PersonService } from '../../services/person.service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-add-person',
  imports: [
    FormsModule
  ],
  templateUrl: './add-person.html'
})
export class AddPerson {
  person: Person = { address: {} };

  constructor(private service: PersonService, private router: Router) {}

  save(): void {
    this.service.add(this.person);
    this.router.navigate(['/']);
  }
}
