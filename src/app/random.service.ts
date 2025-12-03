import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RandomService {
  get(max: number): number {
    const m = Math.max(1, Math.floor(max || 1));
    return Math.floor(Math.random() * m) + 1; // 1..max
  }
}
