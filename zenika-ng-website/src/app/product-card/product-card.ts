import { Component, input, output } from '@angular/core';
import { Product } from '../product/product';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';

@Component({
  imports: [UpperCasePipe, CurrencyPipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input.required<Product>();
  addToBasket = output<Product>(); 
}