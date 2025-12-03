import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from '../random.service';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrls: ['./random.css']
})
export class RandomComponent {
  @Input() max: number = 10;
  value: number | null = null;

  constructor(private rand: RandomService) {}

  generate() {
    this.value = this.rand.get(this.max);
  }

  isLow(): boolean {
    return this.value !== null && this.value <= 0.5 * this.max;
  }
}
