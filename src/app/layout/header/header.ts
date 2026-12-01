import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { buildWhatsAppUrl } from '../../shared/whatsapp';

export interface NavItem {
  label: string;
  slug: string;
  link: string
}

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly navItems: readonly NavItem[] = [
    { label: 'Wedding', slug: 'wedding', link: '/wedding' },
    { label: 'Birthday', slug: 'birthday', link: '/birthday' },
    { label: 'Baby Shower', slug: 'baby-shower', link: '/baby-shower' },
    { label: 'Engagement', slug: 'engagement', link: '/engagement' },
  ];

  readonly otherItems: readonly NavItem[] = [
    { label: 'Housewarming', slug: 'housewarming', link: '/other' },
    { label: 'Anniversary', slug: 'anniversary', link: '/other' },
    { label: 'Naming Ceremony', slug: 'naming-ceremony', link: '/other' },
    { label: 'Save The Date', slug: 'save-the-date', link: '/other' },
    { label: 'Festive & Corporate', slug: 'festive-corporate', link: '/other' },
  ];

  readonly whatsappUrl = buildWhatsAppUrl('Hello MyPrachar Invitation');

  readonly isOtherOpen = signal(false);
  readonly isMobileMenuOpen = signal(false);

  toggleOtherMenu(): void {
    this.isOtherOpen.update((open) => !open);
  }

  closeOtherMenu(): void {
    this.isOtherOpen.set(false);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
    if (!this.isMobileMenuOpen()) {
      this.isOtherOpen.set(false);
    }
  }

  closeAllMenus(): void {
    this.isOtherOpen.set(false);
    this.isMobileMenuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node | null;
    if (target && !this.elementRef.nativeElement.contains(target)) {
      this.isOtherOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeAllMenus();
  }
}
