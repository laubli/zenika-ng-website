import { TestBed } from '@angular/core/testing';
import { BasketService } from './basket.service';
import { BasketItem } from './basket-item';

describe('BasketService', () => {
    let service: BasketService;

    beforeEach(async () => {
        TestBed.configureTestingModule({
        providers: [BasketService]
        });
        service = TestBed.inject(BasketService);
    });

    it('should update the items when a product is added', () => {
        const item: BasketItem = { id: '1', title: 'Product 1', price: 10 };
        service.addItem(item);
        expect(service.items().length).toBe(1);
        expect(service.items()[0]).toEqual(item);
    });

    it('should update the total when a product is added', () => {
        expect(service.total()).toBe(0);
        const item: BasketItem = { id: '1', title: 'Product 1', price: 10 };
        service.addItem(item);
        expect(service.total()).toBe(10);
    });

});
