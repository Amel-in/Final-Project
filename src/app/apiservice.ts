import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  private base="https://fakestoreapi.com/products";
  constructor(private http:HttpClient){}

  getProduct(): Observable<any>{
    return this.http.get(this.base);
  }

  getSingleProducts(id:string){
    return this.http.get(`https://fakestoreapi.com/products/${id}`);
  }

}
