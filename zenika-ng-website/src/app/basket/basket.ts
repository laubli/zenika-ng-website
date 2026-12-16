import { Component, inject, signal } from '@angular/core';
import { BasketService } from './basket.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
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
