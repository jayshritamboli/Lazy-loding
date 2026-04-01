import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductsRoutingModule } from './products-routing.module';
import { ProductDashboardComponent } from './product-dashboard/product-dashboard.component';
import { LaptopComponent } from './product-dashboard/laptop/laptop.component';
import { TabsComponent } from './product-dashboard/tabs/tabs.component';
import { MobileComponent } from './product-dashboard/mobile/mobile.component';


@NgModule({
  declarations: [
    ProductDashboardComponent,
    LaptopComponent,
    TabsComponent,
    MobileComponent
  ],
  imports: [
    CommonModule,
    ProductsRoutingModule
  ]
})
export class ProductsModule { 
  constructor() {
    console.log('Products Module loaded !!!');
  }
}
