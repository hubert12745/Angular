import { Component, signal } from '@angular/core';
import {RandomComponent} from './random/random';
import {ListComponent} from './list/list';

@Component({
  selector: 'app-root',
  imports: [RandomComponent, ListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular');
  message: string = 'To jest pole z AppComponent';

}
