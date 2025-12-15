import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './details.html'
})
export class Details implements OnInit {
  person: Person | null = null;
  error?: string;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      if (!isNaN(id)) {
        this.personService.getById(id).subscribe({
          next: person => (this.person = person),
          error: err => (this.error = 'Błąd pobierania osoby: ' + err.status)
        });
      } else {
        this.error = 'Nieprawidłowy identyfikator osoby.';
      }
    });
  }
}
