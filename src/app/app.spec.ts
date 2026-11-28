import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';
import { App } from './app';
import { Layout } from './pages/layout/layout';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the digital invitation hero heading and footer', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Digital & Video Invitations');
    expect(compiled.querySelector('footer.site-footer')).toBeTruthy();
  });

  it('should filter templates by category and format in Layout', () => {
    const fixture = TestBed.createComponent(Layout);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.filteredTemplates().length).toBe(component.templates.length);

    component.selectedFormat.set('E-Card / PDF');
    expect(component.filteredTemplates().every((item) => item.format === 'E-Card / PDF')).toBe(true);

    component.resetFilters();
    expect(component.filteredTemplates().length).toBe(component.templates.length);
  });

  it('should toggle and display the Other dropdown menu in Header', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector('.nav-dropdown-trigger') as HTMLButtonElement;
    expect(trigger).toBeTruthy();

    trigger.click();
    fixture.detectChanges();

    const menu = compiled.querySelector('.header-dropdown-menu') as HTMLElement;
    expect(menu).toBeTruthy();
    expect(getComputedStyle(menu).display).not.toBe('none');
    expect(menu.textContent).toContain('Housewarming');

    const firstLink = menu.querySelector('.dropdown-link') as HTMLAnchorElement;
    firstLink.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.header-dropdown-menu')).toBeNull();
  });
});
