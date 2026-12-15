import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';
import { ProductCard } from './product-card/product-card';
import { Product } from './product/product';

@Component({
  imports: [RouterOutlet, Menu, ProductCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  isHovered: boolean = false;
  toggleIsHovered(): void {
    this.isHovered = !this.isHovered;
  }
  title = 'my first component';
  products = signal<Product[]>([
  {
    "id": "welsch",
    "title": "Coding the welsch",
    "description": "Tee-shirt col rond - Homme",
    "photo": "/assets/coding-the-welsch.jpg",
    "price": 20,
    "stock": 2
  },
  {
    "id": "world",
    "title": "Coding the world",
    "description": "Tee-shirt col rond - Homme",
    "photo": "/assets/coding-the-world.jpg",
    "price": 18,
    "stock": 1
  },
  {
    "id": "vador",
    "title": "Duck Vador",
    "description": "Tee-shirt col rond - Femme",
    "photo": "/assets/coding-the-stars.jpg",
    "price": 21,
    "stock": 2
  },
  {
    "id": "snow",
    "title": "Coding the snow",
    "description": "Tee-shirt col rond - Femme",
    "photo": "/assets/coding-the-snow.jpg",
    "price": 19,
    "stock": 2
  }
]);

  total = signal<number>(0);
  addToBasket(product: Product): void {
    this.total.set(this.total() + product.price);
    this.products.update((products) =>
      products.map((p) => (p.id === product.id ? { ...p, stock: p.stock - 1 } : p)),
    );
  }
  
  hasProductsInStock = computed<boolean>(() => {
    return this.products().some(product => product.stock > 0);
  });

}