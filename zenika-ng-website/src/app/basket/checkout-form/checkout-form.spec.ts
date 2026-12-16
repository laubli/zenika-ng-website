import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BasketService } from '../basket.service';
import { BasketStubService } from '../basket.stub.service';
import { CheckoutForm } from './checkout-form';

describe('CheckoutForm', () => {
  let component: CheckoutForm;
  let fixture: ComponentFixture<CheckoutForm>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CheckoutForm],
      providers: [provideHttpClientTesting(), { provide: BasketService, useClass: BasketStubService }],
    });
    fixture = TestBed.createComponent(CheckoutForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
