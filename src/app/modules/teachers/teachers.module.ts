import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TeachersRoutingModule } from './teachers-routing.module';
import { TeachersComponent } from './teachers.component';
import { TeachersDetailsComponent } from './components/teachers-details/teachers-details.component';
import { TeachersListComponent } from './components/teachers-list/teachers-list.component';
import { TechNavComponent } from './components/tech-nav/tech-nav.component';


@NgModule({
  declarations: [
    TeachersComponent,
    TeachersDetailsComponent,
    TeachersListComponent,
    TechNavComponent
  ],
  imports: [
    CommonModule,
    TeachersRoutingModule
  ]
})
export class TeachersModule { }
