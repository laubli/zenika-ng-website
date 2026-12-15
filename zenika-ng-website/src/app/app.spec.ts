import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { App } from './app';
import { ProductCard } from './product-card/product-card';
import { BasketService } from './basket/basket.service';
import { BasketStubService } from './basket/basket.stub.service';
import { CatalogService } from './catalog/catalog.service';
import { CatalogStubService } from './catalog/catalog.stub.service';
import { APP_TITLE } from './app.token';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let basketService: BasketService;
  let catalogService: CatalogService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {provide: BasketService, useClass: BasketStubService},
        {provide: CatalogService, useClass: CatalogStubService},
        {provide: APP_TITLE, useValue: 'Bienvenue sur Zenika Ecommerce'}
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;

    basketService = TestBed.inject(BasketService);
    catalogService = TestBed.inject(CatalogService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sould display the products', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-product-card').length).toBe(1);
    expect(compiled.querySelectorAll('app-product-card')[0].textContent).toContain('Coding the welsch');
  });
   
  it('should not display products whose stock is empty', () => {
    const productCards = fixture.debugElement.queryAll(By.directive(ProductCard));
    productCards[0].componentInstance.addToBasket.emit(
      productCards[0].componentInstance.product()
    ); 
    productCards[0].componentInstance.addToBasket.emit(
      productCards[0].componentInstance.product()
    ); 
    fixture.detectChanges();    
    expect(fixture.nativeElement.querySelectorAll('app-product-card').length).toBe(0);
  });

  it('It should display a message when stock is completely empty', () => {
    const productCards = fixture.debugElement.queryAll(By.directive(ProductCard));
    productCards[0].componentInstance.addToBasket.emit(
      productCards[0].componentInstance.product()
    );
    productCards[0].componentInstance.addToBasket.emit(
      productCards[0].componentInstance.product()
    );
    fixture.detectChanges();    
    expect(fixture.nativeElement.querySelector('h6')?.textContent).toContain('Désolé, notre stock est vide !');
  });

  it ('should call "CatalogService.decreaseStock" and "BasketService.addItem" methods when a product is added to the basket', () => {
    const productCards = fixture.debugElement.queryAll(By.directive(ProductCard));
    const product = productCards[0].componentInstance.product();
    const decreaseStockSpy = vi.spyOn(catalogService, 'decreaseStock');
    const addItemSpy = vi.spyOn(basketService, 'addItem');

    productCards[0].componentInstance.addToBasket.emit(product);
    fixture.detectChanges();
    expect(decreaseStockSpy).toHaveBeenCalledWith(product.id);
    expect(addItemSpy).toHaveBeenCalledWith(product);
  });

  it('should display the app title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Bienvenue sur Zenika Ecommerce');
  });
});