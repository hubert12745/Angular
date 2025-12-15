import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './list.html'
})
export class PersonListComponent implements OnInit {
  persons: Person[] = [];
  error?: string;

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.personService.getAll().subscribe({
      next: persons => (this.persons = persons),
      error: err => (this.error = 'Błąd ładowania danych: ' + err.status)
    });
  }

  onDelete(person: Person): void {
    if (!person.id) {
      return;
    }
    this.personService.delete(person.id).subscribe({
      next: () => this.loadPersons(),
      error: err => (this.error = 'Błąd usuwania: ' + err.status)
    });
  }
}
