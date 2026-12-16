import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { App } from './app';
import { APP_TITLE } from './app.token';
import { BasketService } from './basket/basket.service';
import { CatalogService } from './catalog/catalog.service';
import { BasketStubService } from './basket/basket.stub.service';
import { CatalogStubService } from './catalog/catalog.stub.service';
import { ProductCard } from './product-card/product-card';

describe('App', () => {

  let fixture: ComponentFixture<App>;
  let component: App;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: CatalogService, useClass: CatalogStubService },
        { provide: BasketService, useClass: BasketStubService },
        { provide: APP_TITLE, useValue: 'The App Title' },
      ],
    }).overrideComponent(App, {
      remove: {
        imports: [ProductCard],
      },
      add: {
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
      },
    });

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should display the app title', () => {
    const appTitle = (fixture.nativeElement.querySelector('h1') as HTMLElement).textContent;
    expect(appTitle).toContain('Bienvenue sur Zenika Ecommerce');
  });

  it('should display the basket total with currency', () => {
    (TestBed.inject(BasketService) as unknown as BasketStubService).total.set(99);
    fixture.detectChanges();

    const header = (fixture.nativeElement as HTMLElement).querySelector('header');
    expect(header?.textContent).toContain(99); 
    expect(header?.textContent).toContain('€'); 
  });

  it('should display the products', () => {
    const productDebugElements = fixture.debugElement.queryAll(By.css('app-product-card'));

    expect(productDebugElements).toHaveLength(2);

    productDebugElements.forEach((productDebugElement, index) => {
      expect(productDebugElement.properties['product']).toBe(component.products()[index]);
    });
  });

  it('should call "BasketService.addItem" and "CatalogService.decreaseStock" methods when a product is added to the basket', () => {
    const addItemSpy = vi
      .spyOn(TestBed.inject(BasketService), 'addItem')
      .mockReturnValue(of({ id: 't-shirt', title: 't-shirt', price: 10 }));
    const decreaseStockSpy = vi.spyOn(TestBed.inject(CatalogService), 'decreaseStock');

    const productDebugElement = fixture.debugElement.query(By.css('app-product-card'));
    productDebugElement.triggerEventHandler('addToBasket', component.products()[0]);

    // Then
    const { id } = component.products()[0];
    expect(addItemSpy).toHaveBeenCalledWith(id);
    expect(decreaseStockSpy).toHaveBeenCalledWith(id);
  });

  it('should not display products with empty stock', () => {
    // Given
    expect(component.products()).toHaveLength(3);

    // When/Then
    let productDebugElements = fixture.debugElement.queryAll(By.css('app-product-card'));
    expect(productDebugElements).toHaveLength(2); // Note: the third product stock equals 0

    // When
    const catalogStub = TestBed.inject(CatalogService) as unknown as CatalogStubService;
    catalogStub.products.update((products) =>
      products.map((product, index) => (index === 0 ? { ...product, stock: 0 } : product)),
    );
    fixture.detectChanges();

    // Then
    productDebugElements = fixture.debugElement.queryAll(By.css('app-product-card'));
    expect(productDebugElements).toHaveLength(1);
    expect(productDebugElements[0].properties['product']).toBe(component.products()[1]);
  });

  it('should display the message "Désolé, notre stock est vide !" when the stock is completely empty', () => {
    // Given
    let element: HTMLElement | null = fixture.nativeElement.querySelector('h6');
    expect(element).toBeNull();

    // When
    (TestBed.inject(CatalogService) as unknown as CatalogStubService).hasProductsInStock.set(false);
    fixture.detectChanges();

    // Then
    element = fixture.nativeElement.querySelector('h6');

    expect(element).not.toBeNull();
    expect(element?.textContent).toContain('Désolé, notre stock est vide !');
  });
});
