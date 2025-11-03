import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Cart } from './cart/cart';
import { ProductCategory } from './product-category/product-category';
import { Home } from './home/home';
import { Purchase } from './purchase/purchase';
import { Orderdetails } from './orderdetails/orderdetails';

export const routes: Routes = [
    {
        redirectTo: 'login',
        path: '',
        pathMatch: 'full',
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'cart',
        component: Cart
    },
    {
        path: 'product-category/:name',
        component: ProductCategory
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'purchase',
        component: Purchase
    },
    {
        path: 'orderdetails',
        component: Orderdetails
    }
];
