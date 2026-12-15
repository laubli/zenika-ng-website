import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { App } from './app';
import { ProductCard } from './product-card/product-card';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sould display the products', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-product-card').length).toBe(4);
    expect(compiled.querySelectorAll('app-product-card')[0].textContent).toContain('Coding the welsch');
    expect(compiled.querySelectorAll('app-product-card')[1].textContent).toContain('Coding the world');
    expect(compiled.querySelectorAll('app-product-card')[2].textContent).toContain('Duck Vador');
    expect(compiled.querySelectorAll('app-product-card')[3].textContent).toContain('Coding the snow');
  });

  it('should update the total when "addToBasket" class method is called (Class testing)', () => {
    
    expect(fixture.componentInstance.total()).toBe(0);  
    const button = fixture.debugElement.query(By.directive(ProductCard)).nativeElement.querySelector('button');
    button.click();
    expect(fixture.componentInstance.total()).toBe(20);
  });  
    
  it ('should update the total when a product emits the "addToBasket" event (DOM testing)', () => {
    const productCard: ProductCard = fixture.debugElement.query(By.directive(ProductCard)).componentInstance;
    expect(fixture.nativeElement.querySelector('p')?.textContent).toContain('Votre panier s\'élève à 0 €');
    productCard.addToBasket.emit({
      "id": "ID test",
      "title": "title test",
      "description": "description test",
      "photo": "/assets/coding-the-welsch.jpg",
      "price": 20,
      "stock": 2
    });
    fixture.detectChanges();    
    expect(fixture.nativeElement.querySelector('p')?.textContent).toContain('Votre panier s\'élève à 20 €'); 
  });

  it('should should decrease the stock of the product added to the basket', () => {
    expect(fixture.componentInstance.products()[0].stock).toBe(2);
    const productCards = fixture.debugElement.queryAll(By.directive(ProductCard));
    productCards[0].componentInstance.addToBasket.emit(
      productCards[0].componentInstance.product()
    );
    fixture.detectChanges();    
    expect(fixture.componentInstance.products()[0].stock).toBe(1);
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
    expect(fixture.nativeElement.querySelectorAll('app-product-card').length).toBe(3);
    expect(fixture.nativeElement.querySelectorAll('app-product-card')[0].textContent).not.toContain('Coding the welsch');
  });

  it('It should display a message when stock is completely empty', () => {
    const productCards = fixture.debugElement.queryAll(By.directive(ProductCard));
    productCards[0].componentInstance.addToBasket.emit(
      productCards[0].componentInstance.product()
    );
    productCards[0].componentInstance.addToBasket.emit(
      productCards[0].componentInstance.product()
    );
    productCards[1].componentInstance.addToBasket.emit(
      productCards[1].componentInstance.product()
    ); 
    productCards[2].componentInstance.addToBasket.emit(
      productCards[2].componentInstance.product()
    ); 
    productCards[2].componentInstance.addToBasket.emit(
      productCards[2].componentInstance.product()
    ); 
    productCards[3].componentInstance.addToBasket.emit(
      productCards[3].componentInstance.product()
    ); 
    productCards[3].componentInstance.addToBasket.emit(
      productCards[3].componentInstance.product()
    ); 
    fixture.detectChanges();    
    expect(fixture.nativeElement.querySelector('h6')?.textContent).toContain('Désolé, notre stock est vide !');
  });
});