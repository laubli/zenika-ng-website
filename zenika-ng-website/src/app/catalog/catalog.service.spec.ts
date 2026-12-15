import { TestBed } from '@angular/core/testing';
import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
    let service: CatalogService;

    beforeEach(async () => {
        TestBed.configureTestingModule({
        providers: [ CatalogService ]
        });
        service = TestBed.inject(CatalogService);
    });

    it('should decrease the product stock', () => {
        const productId = service.products()[0].id;
        const initialStock = service.products()[0].stock;
        service.decreaseStock(productId);
        const updatedStock = service.products()[0].stock;
        expect(updatedStock).toBe(initialStock - 1);
    });

    it('should not decrease the product stock when stock is empty', () => {
        const productId = service.products()[0].id;        
        const stock = service.products()[0].stock;
        for (let i = 0; i < stock + 1; i++) {
            service.decreaseStock(productId);
        }
        const updatedStock = service.products()[0].stock;
        expect(updatedStock).toBe(0);
    });

});
