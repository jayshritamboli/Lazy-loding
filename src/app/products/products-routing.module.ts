import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductDashboardComponent } from './product-dashboard/product-dashboard.component';
import { TabsComponent } from './product-dashboard/tabs/tabs.component';
import { LaptopComponent } from './product-dashboard/laptop/laptop.component';
import { MobileComponent } from './product-dashboard/mobile/mobile.component';

const routes: Routes = [
  {
    path:'',
    component: ProductDashboardComponent,
      children:[
        { path: 'laptop', 
          component: LaptopComponent },

        { path: 'tabs', 
          component: TabsComponent },

        { path: 'mobile', 
          component: MobileComponent }
      ]

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule { 

}
