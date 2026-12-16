import { Component, inject, signal } from '@angular/core';
import { BasketService } from './basket.service';
import { CurrencyPipe } from '@angular/common';
import { CheckoutForm } from './checkout-form/checkout-form';

@Component({
  imports: [CurrencyPipe, CheckoutForm],
  selector: 'app-basket',
  styleUrl: './basket.css',
  templateUrl: './basket.html',
})
export class Basket {  
  basketService = inject(BasketService);

  items = this.basketService.items;
  hasError = signal(false);
  
  total = this.basketService.total;
}
