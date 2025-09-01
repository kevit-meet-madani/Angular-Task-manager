import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-task',
  templateUrl: './update-task.component.html',
  styleUrl: './update-task.component.scss'
})
export class UpdateTaskComponent {
    updatetask!:FormGroup

    @Output() update = new EventEmitter<Task>();

    constructor(private taskService:TaskService,private router:Router){}

    ngOnInit(){
        const datePattern = /^\d{4}-\d{2}-\d{2}$/;
        this.updatetask = new FormGroup({
           id:new FormControl('',[Validators.required, Validators.minLength(2)]),
           title:new FormControl('',[Validators.required,Validators.minLength(5)]),
           status:new FormControl('',[Validators.required,Validators.minLength(5)]),
           dueDate:new FormControl('',[Validators.required,Validators.pattern(datePattern)])
        })
    
         this.updatetask.statusChanges.subscribe(status => {
        console.log('Form status:', status); // 'VALID' or 'INVALID'
        console.log('Is form invalid?', this.updatetask.invalid);
      });
      }

    OnSubmit(){
       this.taskService.updateTask(this.updatetask.value.id,this.updatetask.value).subscribe({
          next: (respones) => {
            console.log("Task updated");
          },
          error: (error) => {
            console.log(error);
          },
          complete: () => {
             this.router.navigate(['/tasklist']);
          }
       });
       
    }
}
