import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarCount } from '../../services/car-count';
import { BookingCount } from '../../services/booking-count';
import { BookingService } from '../../services/booking-service';
import { APIResponce } from '../../model/car';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  totalCars: number = 0;
  totalBookings: number = 0;
  totalCustomers: number = 0;

  private bookingCountService = inject(BookingCount);
  private bookingService = inject(BookingService);

  constructor(private carCount: CarCount, private http: HttpClient) {}

  ngOnInit(): void {

    // --- Fetch Cars ---
    this.http.get<APIResponce>("https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars")
      .subscribe((res: APIResponce) => {
        const cars = res.data ?? [];
        this.carCount.setCount(cars.length);       // update CarCount service
      });

    // Subscribe to live car count
    this.carCount.carCount$.subscribe(count => {
      this.totalCars = count;
    });

    // --- Fetch Bookings ---
    this.bookingService.getAllBooking().subscribe((res: any) => {
      const bookings = res.data ?? [];

      // Update BookingCount service
      this.bookingCountService.setCount(bookings.length);

      // Calculate total unique customers
      const uniqueCustomers = new Set(bookings.map((b: any) => b.customerName));
      this.totalCustomers = uniqueCustomers.size;
    });

    // Subscribe to live booking count
    this.bookingCountService.bookingCount$.subscribe(count => {
      this.totalBookings = count;
    });
  }
}