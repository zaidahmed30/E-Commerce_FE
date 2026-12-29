import { Routes } from '@angular/router';
import{CategoryComponent} from './component/category-component/category-component';
import{ProductComponent} from './component/product-component/product-component';
import{CartComponent} from './component/cart-component/cart-component';

export const routes: Routes = [
    {path:'categories', component: CategoryComponent},
    {path:'products',component:ProductComponent},
    {path:'carts',component:CartComponent},
];
