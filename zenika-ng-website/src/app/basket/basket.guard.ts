import { inject } from "@angular/core";
import { CanMatchFn } from "@angular/router";
import { BasketService } from "./basket.service";
import { map } from "rxjs/internal/operators/map";
import { Observable } from "rxjs/internal/Observable";

export const basketGuard: CanMatchFn = (): Observable<boolean> => {
  const basketService = inject(BasketService);
  return basketService.fetchBasket()
    .pipe(map(({ length }) => length > 0));
};