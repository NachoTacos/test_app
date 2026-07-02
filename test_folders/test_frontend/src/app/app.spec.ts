import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';
import { provideHttpClient } from '@angular/common/http';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideHttpClient()] 
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the Dashboard title', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    // Disparamos la detección de cambios inicial
    fixture.detectChanges(); 
    await fixture.whenStable();
    
    const compiled = fixture.nativeElement as HTMLElement;
    // Alineamos la expectativa con tu etiqueta <h2> actual
    expect(compiled.querySelector('h2')?.textContent).toContain('Dashboard');
  });
});