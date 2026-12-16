import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckoutDetails } from '../basket-item';
import { BasketService } from '../basket.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-checkout-form',
  styleUrl: './checkout-form.css',
  templateUrl: './checkout-form.html',
})
export class CheckoutForm {  
  private basketService = inject(BasketService);
  
  protected orderNumber = signal<number | undefined>(undefined);

  protected checkoutInProgress = signal(false);

  protected checkoutError = signal(false);

   protected checkout(checkoutDetails: CheckoutDetails) {
    this.checkoutInProgress.set(true);

    this.basketService.checkout(checkoutDetails).subscribe({
      next: ({ orderNumber }) => {
        this.orderNumber.set(orderNumber);
      },
      error: () => {
        this.checkoutInProgress.set(false);
        this.checkoutError.set(true);
      },
    });
  }
}
