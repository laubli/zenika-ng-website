import { computed, inject, Injectable, signal } from "@angular/core";
import { BasketItem, CheckoutOrder } from "./basket-item";
import { HttpClient } from "@angular/common/http";
import { tap } from "rxjs/internal/operators/tap";
import { Observable } from "rxjs/internal/Observable";
import { CheckoutDetails } from "./basket-item";

@Injectable({
  providedIn: 'root'
})
export class BasketService {     
    private httpClient = inject(HttpClient);
    
    private _items = signal<BasketItem[]>([]);
    items = this._items.asReadonly();
    
    fetchBasket(): Observable<BasketItem[]> {
        return this.httpClient
        .get<BasketItem[]>('http://localhost:8081/api/basket')
        .pipe(tap((items) => this._items.set(items)));
    }

   addItem(productId: string): Observable<BasketItem> {
        return this.httpClient
        .post<BasketItem>('http://localhost:8081/api/basket', { productId })
        .pipe(tap((item) => this._items.update((items) => [...items, item])));
    }
    
    total = computed(() => this._items().reduce((acc, item) => acc + item.price, 0));

    checkout(checkoutDetails: CheckoutDetails): Observable<CheckoutOrder> {
        return this.httpClient
        .post<CheckoutOrder>('http://localhost:8081/api/basket/checkout', checkoutDetails)
        .pipe(tap(() => this._items.set([])));
    }
}