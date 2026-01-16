import { TestBed } from '@angular/core/testing';
import { Aplicacion } from './aplicacion';

describe('Aplicacion', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aplicacion],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(Aplicacion);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(Aplicacion);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, clicker');
  });
});
