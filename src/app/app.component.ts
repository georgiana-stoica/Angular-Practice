import {Component} from '@angular/core';
import {TasksComponent} from './tasks/tasks.component';

@Component({
  selector: 'app-root',
  imports: [
    TasksComponent
  ],
  templateUrl: './app.component.html',
  standalone: true
})
export class AppComponent {
}
