import {Component} from '@angular/core';
import {Tasks} from './tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [
    Tasks
  ],
  templateUrl: './app.html',
  standalone: true
})
export class App {
}
