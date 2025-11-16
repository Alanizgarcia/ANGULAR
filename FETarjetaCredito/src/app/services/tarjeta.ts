import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Tarjeta {
  private MyAppUrl = 'http://localhost:4200/';
  private MyApiUrl = 'api/tarjeta';

  constructor(private http:HttpClient){}

  getListTarjetas(): Observable<any>{
    return this.http.get(this.MyAppUrl + this.MyApiUrl);
  }

  deleteTarjeta(id: number): Observable<any> {
    return this.http.delete(this.MyAppUrl + this.MyApiUrl + id);
  }

  saveTarjeta(tarjeta: any): Observable<any>{
    return this.http.post(this.MyAppUrl + this.MyApiUrl, tarjeta);
  }

  UpdateTarjeta(id: number, tarjeta: any): Observable<any>{
    return this.http.put(this.MyAppUrl + this.MyApiUrl + id, tarjeta);

  }
}
