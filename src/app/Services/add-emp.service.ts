import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AddEmpService {

  registerEndPoint:any='http://localhost:5132/api/Employee/CreateUser';
  
  constructor(private httpclient:HttpClient) { }
  createUserAccount(PostObj:any):Observable<any>
  {
    return this.httpclient.post(this.registerEndPoint,PostObj);
    // return this.httpclient.post('http://localhost:5019/api/User/CreateUser',PostObj);
  }
}
