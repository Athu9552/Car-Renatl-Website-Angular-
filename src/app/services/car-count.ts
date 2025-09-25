import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarCount {
  private carCount = new BehaviorSubject<number>(0); // initial value
  carCount$ = this.carCount.asObservable(); // observable for components

  setCount(count: number) {
    this.carCount.next(count); // set a new count
  }

  increment() {
    this.carCount.next(this.carCount.value + 1); // increase by 1
  }

  decrement() {
    this.carCount.next(this.carCount.value - 1); // decrease by 1
  }
}
