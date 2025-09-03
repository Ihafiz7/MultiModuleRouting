import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { StudentsComponent } from './modules/students/students.component';
import { TeachersComponent } from './modules/teachers/teachers.component';
import { AboutComponent } from './components/about/about.component';

const routes: Routes = [
  { path: '', redirectTo:"/home", pathMatch:"full"},
  { path:'home', component:HomeComponent},
  { path:'about', component:AboutComponent},
  { path: 'students', component: StudentsComponent, loadChildren: () => import('./modules/students/students.module').then(m => m.StudentsModule) }, 
  { path: 'teachers', component: TeachersComponent, loadChildren: () => import('./modules/teachers/teachers.module').then(m => m.TeachersModule) },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
