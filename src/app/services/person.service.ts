// TypeScript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private readonly API_URL = 'http://localhost:8080/api/persons';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Person[]> {
    return this.http.get<Person[]>(this.API_URL);
  }

  getById(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.API_URL}/${id}`);
  }

  add(person: Person): Observable<Person> {
    return this.http.post<Person>(this.API_URL, person);
  }

  update(id: number, person: Person): Observable<Person> {
    return this.http.put<Person>(`${this.API_URL}/${id}`, person);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
