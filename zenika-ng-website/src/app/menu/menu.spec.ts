import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Menu } from './menu';
import { BasketStubService } from '../basket/basket.stub.service';
import { BasketService } from '../basket/basket.service';

describe('Menu', () => {
  let component: Menu;
  let fixture: ComponentFixture<Menu>;
  let basketService: BasketService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Menu],
      providers: [{provide: BasketService, useClass: BasketStubService}],
    }).compileComponents();

    fixture = TestBed.createComponent(Menu);
    component = fixture.componentInstance;
    await fixture.whenStable();
    basketService = TestBed.inject(BasketService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the number of items', () => {
    basketService.addItem({ id: '1', title: 'Product 1', price: 10 });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('span')?.textContent).toContain('1');
  });
});
