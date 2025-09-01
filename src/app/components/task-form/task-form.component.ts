import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators , ReactiveFormsModule} from '@angular/forms';
import { Task } from '../../data';


@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent implements OnInit{

  taskform!:FormGroup

  @Output() add = new EventEmitter<Task>();
  
  ngOnInit(){
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    this.taskform = new FormGroup({
       id:new FormControl('',[Validators.required, Validators.minLength(2)]),
       title:new FormControl('',[Validators.required,Validators.minLength(5)]),
       status:new FormControl('',[Validators.required,Validators.minLength(5)]),
       dueDate:new FormControl('',[Validators.required,Validators.pattern(datePattern)])
    })

     this.taskform.statusChanges.subscribe(status => {
    console.log('Form status:', status); // 'VALID' or 'INVALID'
    console.log('Is form invalid?', this.taskform.invalid);
  });
  }

  OnSubmit(){
    console.log("Form submitted successfully..")
    this.add.emit(this.taskform.value);
  }
}
