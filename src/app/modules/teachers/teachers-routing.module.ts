import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TeachersComponent } from './teachers.component';
import { TeachersListComponent } from './components/teachers-list/teachers-list.component';
import { TeachersDetailsComponent } from './components/teachers-details/teachers-details.component';

const routes: Routes = [
  { path: '', redirectTo:'/teachers/list',pathMatch:'full' },
  { path:'list', component: TeachersListComponent },
  { path:'details', component: TeachersDetailsComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TeachersRoutingModule { }
