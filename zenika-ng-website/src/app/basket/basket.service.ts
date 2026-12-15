import { computed, Injectable, signal } from "@angular/core";
import { BasketItem } from "./basket-item";

@Injectable({
  providedIn: 'root'
})
export class BasketService { 
    private _items = signal<BasketItem[]>([]);
    items = this._items.asReadonly();
    
    total = computed(() => this._items().reduce((acc, item) => acc + item.price, 0));
    addItem(item: BasketItem): void {
        this._items.update((items) => [...items, item]);
    }
}