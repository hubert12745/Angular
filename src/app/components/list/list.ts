import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatListModule, MatButtonModule, MatIconModule, MatCardModule, MatToolbarModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css']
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
