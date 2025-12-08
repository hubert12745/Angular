import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './list.html'
})
export class List implements OnInit {
  persons: Person[] = [];

  constructor(
    private service: PersonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.persons = this.service.getAll();
  }

  add(): void {
    this.router.navigate(['/add']);
  }

  goToDetails(index: number): void {
    this.router.navigate(['/details', index]);
  }

  delete(index: number): void {
    this.service.delete(index);
    this.persons = this.service.getAll();
  }
}
