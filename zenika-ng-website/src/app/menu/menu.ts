import { Component, computed, inject } from '@angular/core';
import { BasketService } from '../basket/basket.service';

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  basketService = inject(BasketService);
  numberOfItems = computed<number>(() => this.basketService.items().length);
}
