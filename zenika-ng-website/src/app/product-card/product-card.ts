import { Component, input, output } from '@angular/core';
import { Product } from '../catalog/product/product';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [UpperCasePipe, CurrencyPipe, RouterLink],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input.required<Product>();
  addToBasket = output<Product>(); 
}