import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FeedbackFormComponent } from './feedback-form/feedback-form.component';

const routes: Routes = [
   { path: 'dashboard-data', component: DashboardComponent },
   { path: 'feedback-form', component: FeedbackFormComponent },
   { path: '', redirectTo: '/dashboard-data', pathMatch: 'full' },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
