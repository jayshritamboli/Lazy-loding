import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing.module';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { ActiveComponent } from './user-dashboard/active/active.component';
import { InactiveComponent } from './user-dashboard/inactive/inactive.component';


@NgModule({
  declarations: [
    UserDashboardComponent,
    ActiveComponent,
    InactiveComponent
  ],
  imports: [
    CommonModule,
    UsersRoutingModule
  ]
})
export class UsersModule { 
  constructor() {
    console.log('Users Module loaded !!!');
  }
}
