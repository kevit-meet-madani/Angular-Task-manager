import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../data';

@Pipe({
  name: 'statusFilter'
})
export class StatusFilterPipe implements PipeTransform {

  transform(tasks:Task[]): Task[] {
    return tasks.filter(task => task.status === "Completed" || task.status === "Pending")
  }

}
