import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Product } from './product/product';
import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
  let service: CatalogService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    service = TestBed.inject(CatalogService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Verify that none of the tests make any extra HTTP requests
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('fetchProducts', () => {
    it('should trigger an http call to get the product list', () => {
      service.fetchProducts().subscribe();

      const req = httpTestingController.expectOne('http://localhost:8081/api/products');
      expect(req.request.method).toBe('GET');
    });

    it('should expose an observable with the product list', () => {
      const responseProducts: Product[] = [
        { id: 't-shirt', title: 't-shirt', price: 10, description: '', photo: '', stock: 2 },
        { id: 'sweatshirt', title: 'sweatshirt', price: 20, description: '', photo: '', stock: 3 },
      ];

      let products: Product[] | undefined;
      service.fetchProducts().subscribe((value) => (products = value));

      const req = httpTestingController.expectOne('http://localhost:8081/api/products');
      req.flush(responseProducts);

      expect(products).toBe(responseProducts);
    });

    it('should update products with the received products when the http call succeed', () => {
      expect(service.products()).toBe(undefined);

      const responseProducts: Product[] = [
        { id: 't-shirt', title: 't-shirt', price: 10, description: '', photo: '', stock: 2 },
        { id: 'sweatshirt', title: 'sweatshirt', price: 20, description: '', photo: '', stock: 3 },
      ];

      service.fetchProducts().subscribe();

      const req = httpTestingController.expectOne('http://localhost:8081/api/products');
      req.flush(responseProducts);

      expect(service.products()).toBe(responseProducts);
    });
  });

  describe('decreaseStock', () => {
    it('should decrease the product stock', () => {
      // Given
      service['_products'].set([
        { id: 'welsch', title: 'welsch', price: 10, description: '', photo: '', stock: 2 },
        { id: 'sweatshirt', title: 'sweatshirt', price: 20, description: '', photo: '', stock: 3 },
      ]);

      expect(service.products()?.[0].stock).toBe(2);

      // When
      service.decreaseStock('welsch');

      // Then
      expect(service.products()?.[0].stock).toBe(1);
    });

    it('should not decrease the product stock when stock is empty', () => {
      // Given
      service['_products'].set([
        { id: 'welsch', title: 'welsch', price: 10, description: '', photo: '', stock: 2 },
        { id: 'sweatshirt', title: 'sweatshirt', price: 20, description: '', photo: '', stock: 3 },
      ]);

      expect(service.products()?.[0].stock).toBe(2);

      // When
      service.decreaseStock('welsch');
      // Then
      expect(service.products()?.[0].stock).toBe(1);

      // When
      service.decreaseStock('welsch');
      // Then
      expect(service.products()?.[0].stock).toBe(0);

      // When
      service.decreaseStock('welsch');
      // Then
      expect(service.products()?.[0].stock).toBe(0);
    });
  });
});
