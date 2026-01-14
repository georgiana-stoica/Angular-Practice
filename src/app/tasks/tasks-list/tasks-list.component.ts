import {Component, computed, inject, signal} from '@angular/core';
import {TaskItemComponent} from './task-item/task-item.component';
import {TasksService} from '../tasks.service';
import {TasksServiceToken} from '../../../main';

@Component({
  selector: 'app-tasks-list',
  imports: [
    TaskItemComponent
  ],
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  standalone: true
})
export class TasksListComponent {
  selectedFilter = signal<string>('all');
  private taskService = inject(TasksServiceToken);
  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.taskService.allTasks().filter((task) => task.status === 'OPEN');
      case 'in-progress':
        return this.taskService.allTasks().filter((task) => task.status === 'IN_PROGRESS');
      case 'done':
        return this.taskService.allTasks().filter((task) => task.status === 'DONE');
      default:
        return this.taskService.allTasks();
    }
  });

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
