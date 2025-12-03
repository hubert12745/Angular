import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css']
})
export class ListComponent {
  items: string[] = [];
  newItem: string = '';

  add() {
    const v = this.newItem.trim();
    if (v) {
      this.items.push(v);
      this.newItem = '';
    }
  }

  remove(index: number) {
    this.items.splice(index, 1);
  }
}
