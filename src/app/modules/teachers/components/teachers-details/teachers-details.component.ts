import { Component } from '@angular/core';

@Component({
  selector: 'app-teachers-details',
  templateUrl: './teachers-details.component.html',
  styleUrls: ['./teachers-details.component.scss']
})
export class TeachersDetailsComponent {
  teacher: any = {
    id: 1,
    name: 'Mr. Anderson',
    subject: 'Mathematics',
    experience: 10
  };
}
