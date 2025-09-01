import { Injectable } from '@angular/core';
import { Task } from '../data';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  constructor(private http:HttpClient) { }

  private url =   'https://68779c3edba809d901f02af6.mockapi.io/Task'

  addTask(task:Task){
    console.log(task);
    return this.http.post(this.url,task);
  }

  updateTask(id:number,task:Task){
    return this.http.put<Task[]>(`${this.url}/${id}`,task);
  }

  deleteTask(id:number){
     return this.http.delete<Task[]>(`${this.url}/${id}`)
  }

  getTasks():Observable<Task[]>{
     return this.http.get<Task[]>(`${this.url}`);
  }
}
