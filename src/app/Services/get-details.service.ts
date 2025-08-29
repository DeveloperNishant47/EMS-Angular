import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GetDetailsService {

  constructor(private httpclient:HttpClient) 
  {

  }

  GetUserDetails():Observable<any>  //publication-subscription policy
  {
    // return this.httpclient.get('http://localhost:5132/api/Employee/GetDetails');
    return this.httpclient.get('http://localhost:5132/api/Employee/GetDetails');
  }
}
