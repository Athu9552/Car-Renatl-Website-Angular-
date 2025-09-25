import { Component, inject, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { BookingCount } from '../../services/booking-count';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule,DatePipe],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking implements OnInit{

  carList: any[] = [];
  bookingList: any[] = [];
  bookingSrv = inject(BookingService);
  bookingCount = inject(BookingCount);
  bookingForm: FormGroup = new FormGroup({
    customerName: new FormControl(""),
    customerCity: new FormControl(""),
    mobileNo: new FormControl(""),
    email: new FormControl(""),
    bookingId: new FormControl(0),
    carId: new FormControl(""),
    bookingDate: new FormControl(""),
    discount: new FormControl(""),
    totalBillAmount: new FormControl(""),
  })

  ngOnInit(): void {
    this.getCarList();
    this.getBookings();
  }

  getCarList(){
    this.bookingSrv.getAllcars().subscribe((res:any)=>{
      this.carList = res.data;
    })
  }

    getBookings(){
    this.bookingSrv.getAllBooking().subscribe((res:any)=>{
      this.bookingList = res.data;
       this.bookingCount.setCount(this.bookingList.length);
    })
  }

  onSave(){
    debugger;
    const formValue = this.bookingForm.value;
    console.log('Payload:', formValue);
    this.bookingSrv.saveBooking(formValue).subscribe((res:any)=>{
      if(res.result){
        alert("Booking Successful");
        this.getBookings();
      }else{
        alert(res.message);
      }
    })
  }
  
}