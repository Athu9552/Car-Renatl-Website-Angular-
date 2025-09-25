import { Component, inject, OnInit } from '@angular/core';
import { APIResponce, CarModel } from '../../model/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CarCount } from '../../services/car-count';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css'
})

export class Vehicles implements OnInit{

  count: number = 0;
  newCarObj: CarModel;

  http= inject(HttpClient);
  carList: CarModel[] = [];

constructor(private carCount: CarCount) {
  this.newCarObj = new CarModel();
}

  ngOnInit(): void {
    this.getAllCars();
  }

  getAllCars(){
    this.http.get<APIResponce>("https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars").subscribe((res: APIResponce)=>{
    this.carList = res.data;
    this.carCount.setCount(this.carList.length);
    });
  }

  onSaveCar(): void {
    debugger;
    this.http.post<APIResponce>("https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar", this.newCarObj).subscribe((res: APIResponce) => {
      debugger;
      if (res.result) {
        alert("Vehicle Created Success");
        this.getAllCars();
      } else {
        alert(res.message);
      }
    });
  }

    onUpdateCar(): void {
    debugger;
    this.http.put<APIResponce>("https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCar", this.newCarObj).subscribe((res: APIResponce) => {
      debugger;
      if (res.result) {
        alert("Vehicle Updated Success");
        this.getAllCars();
      } else {
        alert(res.message);
      }
    });
  }

    onDeleteCaById(id: number): void {
    debugger;
    this.http.delete<APIResponce>("https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId?carid="+id).subscribe((res: APIResponce) => {
      debugger;
      if (res.result) {
        alert("Vehicle Deleted Success");
        this.getAllCars();
      } else {
        alert(res.message);
      }
    });
  }

  onEdit(data: CarModel){
    this.newCarObj = data;
  }

}