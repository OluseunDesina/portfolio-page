import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TBillCalculatorComponent } from './t-bill-calculator.component';

describe('TBillCalculatorComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TBillCalculatorComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('shows the worked example by default', () => {
    const fixture = TestBed.createComponent(TBillCalculatorComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('22.7%');
    expect(text).toContain('₦815,507');
  });

  it('updates when the rate is typed', () => {
    const fixture = TestBed.createComponent(TBillCalculatorComponent);
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector('#rate') as HTMLInputElement;

    input.value = '10';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.componentInstance.discountRatePct()).toBe(10);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('11.1%');
  });

  it('asks the user to check their numbers when the amount is cleared', () => {
    const fixture = TestBed.createComponent(TBillCalculatorComponent);
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector('#face') as HTMLInputElement;

    input.value = '';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Check your numbers');
  });
});
