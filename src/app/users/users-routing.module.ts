import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { ActiveComponent } from './user-dashboard/active/active.component';
import { InactiveComponent } from './user-dashboard/inactive/inactive.component';

const routes: Routes = [
  {
    path:'',
    component: UserDashboardComponent,
    children:[
      {
        path:'active',
        component: ActiveComponent
      },
      {
        path:'inactive',
        component: InactiveComponent
      }
    ]

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
