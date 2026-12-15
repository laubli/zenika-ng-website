import { Injectable, signal } from "@angular/core";
import { BasketItem } from "./basket-item";
import { BasketService } from "./basket.service";

// Note: do not use `{ providedIn: "root" }` metadata
// because the stub will be provided manually in our tests.
@Injectable()
export class BasketStubService implements Partial<BasketService> {
  items = signal<BasketItem[]>([]);
  total = signal(0);
  addItem(item: BasketItem): void {
    this.items.update((items) => [...items, item]);
  }
}