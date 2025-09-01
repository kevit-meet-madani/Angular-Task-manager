import { Component, Input, OnInit } from '@angular/core';
import { Task } from '../../data';
import { TaskService } from '../../services/task.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit{
   
   constructor(private taskService:TaskService){}

   @Input() task!:Task
   @Input() update!:Task

   tasks:Task[] = []

   ngOnInit(){
      this.getTasks();
   }

   addTask(task:Task){
      this.taskService.addTask(task).subscribe({
         next:(response) =>{
            console.log(response);
         },

         error:(err) => {
            console.log(err);
         }
      })
   }

   onDelete(id:number){
     this.taskService.deleteTask(id).subscribe({
         next:(response) =>{
            console.log(response);
         },

         error:(err) => {
            console.log(err);
         }
      });
   }

   onChange(task:Task){
      this.taskService.updateTask(task.id,task).subscribe({
         next:(response) =>{
            console.log(response);
         },

         error:(err) => {
            console.log(err);
         }
      });
   }

   getTasks(){
      this.taskService.getTasks().subscribe(subs => {
         this.tasks = subs
      })
   }
}
