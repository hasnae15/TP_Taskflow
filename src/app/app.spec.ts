import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the title in the header', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header h1')?.textContent).toContain('TaskFlow');
  });

  it('should be split into header, body (aside + catalogue) and footer components', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header app-panier')).toBeTruthy();
    expect(compiled.querySelector('app-body app-aside aside')?.children.length).toBe(0);
    expect(compiled.querySelector('app-body main app-catalogue')).toBeTruthy();
    expect(compiled.querySelector('app-footer footer')).toBeTruthy();
  });

});
