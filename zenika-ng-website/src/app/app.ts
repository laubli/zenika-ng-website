import { Component, inject, signal } from '@angular/core';
import { Menu } from './menu/menu';
import { ProductCard } from './product-card/product-card';
import { Product } from './product/product';
import { CatalogService } from './catalog/catalog.service';
import { BasketService } from './basket/basket.service';
import { APP_TITLE, appTitleProvider } from './app.token';

@Component({
  imports: [Menu, ProductCard],
  providers: [appTitleProvider],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  appTitle = inject(APP_TITLE);
  catalogService = inject(CatalogService);
  basketService = inject(BasketService);
  isHovered: boolean = false;
  toggleIsHovered(): void {
    this.isHovered = !this.isHovered;
  }
  title = 'my first component';
  addToBasket(product: Product): void {
    this.basketService.addItem({ ...product });
    this.catalogService.decreaseStock(product.id);
  }
}