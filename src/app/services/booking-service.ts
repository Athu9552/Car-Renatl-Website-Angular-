import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  apiUrl: string = "https://freeapi.miniprojectideas.com/api/CarRentalApp";
  constructor(private http: HttpClient) { }

  getAllBooking(){
    return this.http.get(this.apiUrl+"/geAllBookings");
  }

  getAllcars(){
    return this.http.get(this.apiUrl+"/GetCars");
  }

  saveBooking(data:any){
    debugger;
    return this.http.post(this.apiUrl+"/CreateNewBooking",data);
  }
  
}