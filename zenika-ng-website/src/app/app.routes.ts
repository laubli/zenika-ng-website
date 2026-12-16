import { Routes } from '@angular/router';
import { Catalog } from './catalog/catalog';
import { Basket } from './basket/basket';
import { EmptyBasket } from './empty-basket/empty-basket';
import { basketGuard } from './basket/basket.guard';

export const routes: Routes = [
    {path: 'catalog', component: Catalog},
    {path: 'basket', component: Basket, canMatch: [basketGuard]},
    {path: 'basket', component: EmptyBasket},
    {path: 'product/:id', loadComponent: () => import('./product-details/product-details')},
    {path: '**', redirectTo: 'catalog'},
];
