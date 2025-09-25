import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingCount {
  // Initialize with 0 bookings
  private bookingCount = new BehaviorSubject<number>(0);
  
  // Observable for components to subscribe
  bookingCount$ = this.bookingCount.asObservable();

  // Set the booking count explicitly
  setCount(count: number) {
    this.bookingCount.next(count);
  }

  // Increment booking count by 1
  increment() {
    this.bookingCount.next(this.bookingCount.value + 1);
  }

  // Decrement booking count by 1
  decrement() {
    this.bookingCount.next(this.bookingCount.value - 1);
  }
}