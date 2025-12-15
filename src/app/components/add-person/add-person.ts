import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Person } from '../../models/person';
import { PersonService } from '../../services/person.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-person.html'
})
export class AddPerson {
  person: Person = { firstName: '', lastName: '', age: 0 };

  constructor(private service: PersonService, private router: Router) {}

  save(): void {
    this.service.add(this.person).subscribe({
      next: () => this.router.navigate(['/list']),
      error: err => console.error('Błąd zapisu osoby:', err)
    });
  }
}
