import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../data';
import { response } from 'express';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient,private router:Router) { }

  private url = 'https://68779c3edba809d901f02af6.mockapi.io/login';

  login(user:User){
      this.http.get<User>(`${this.url}/${user.email}`).subscribe({
        next: (response) => {
          
          response.forEach(data => {
            console.log(data)
             if(data["password"] === user["password"]){
              this.router.navigate(['/dashboard']);
             }
          });
          console.log("Sorry incorrect credentials");
          
        },
        
        error:(error) => {
          console.log(error);
        } 
      })
      this.router.navigate(['/dashboard']);
  }
}
