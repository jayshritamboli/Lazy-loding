import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/componants/home/home.component';
import { ProductDashboardComponent } from './products/product-dashboard/product-dashboard.component';
import { UserDashboardComponent } from './users/user-dashboard/user-dashboard.component';

const routes: Routes = [
{
  path:'home',
  component: HomeComponent
},
{
  path:'',
  component: HomeComponent
},
{
  path:'products',
  // component: ProductDashboardComponent
  loadChildren:() => import('./products/products.module').then(m => m.ProductsModule)
},
{
  path:'users',
  // component: UserDashboardComponent
  loadChildren:() => import('./users/users.module').then(m => m.UsersModule)
}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
