import { Component, inject, signal } from '@angular/core';
import { CatalogService } from './catalog.service';
import { Product } from './product/product';
import { BasketService } from '../basket/basket.service';
import { ProductCard } from '../product-card/product-card';
import { APP_TITLE } from '../app.token';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ProductCard, RouterLink],
  selector: 'app-catalog',
  styleUrl: './catalog.css',
  templateUrl: './catalog.html',
})
export class Catalog {    
  appTitle = inject(APP_TITLE);

  catalogService = inject(CatalogService);
  basketService = inject(BasketService);

  products = this.catalogService.products;
  hasError = signal(false);

  constructor() {
    this.catalogService.fetchProducts().subscribe({
      error: () => this.hasError.set(true)
    });
    this.basketService.fetchBasket().subscribe({
      error: () => this.hasError.set(true)
    });
  }

  addToBasket(product: Product): void {
    this.basketService.addItem(product.id).subscribe({
      error: () => this.hasError.set(true)
    });
    this.catalogService.decreaseStock(product.id);
  }

  isHovered: boolean = false;

  toggleIsHovered(): void {
    this.isHovered = !this.isHovered;
  }
}
