import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';
import { DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { registerLocaleData } from "@angular/common";
import localeFr from "@angular/common/locales/fr";

registerLocaleData(localeFr);
describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard, CurrencyPipe, UpperCasePipe],
      providers: [
    { provide: LOCALE_ID, useValue: "fr" },
    { provide: DEFAULT_CURRENCY_CODE, useValue: "EUR" }],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('product', {
      "id": "ID test",
      "title": "title test",
      "description": "description test",
      "photo": "/assets/coding-the-welsch.jpg",
      "price": 20,
      "stock": 2
    });

    fixture.detectChanges();
    await fixture.whenStable();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the product photo as image url', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('img')?.getAttribute('src')).toContain('/assets/coding-the-welsch.jpg');
  });

  it('should display the product description', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a')?.textContent).toContain('description test');
  });

  it('should display the product title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('small')?.textContent).toContain('TITLE TEST');
  });

  it('should display the product price', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('p')?.textContent).toContain('20,00');
    expect(compiled.querySelector('p')?.textContent).toContain('€');
  });

  it('should emit addToBasket event with the given product when the button is clicked', () => {
    const addToBasketSpy = vi.spyOn(fixture.componentInstance.addToBasket, 'emit');
    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    button?.click();   
    expect(addToBasketSpy).toHaveBeenCalledWith({
      "id": "ID test",
      "title": "title test",
      "description": "description test",
      "photo": "/assets/coding-the-welsch.jpg",
      "price": 20,
      "stock": 2
    });
  });
});
