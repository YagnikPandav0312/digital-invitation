import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface NavItem {
  label: string;
  slug: string;
}

@Component({
  selector: 'app-header',
  imports: [NgTemplateOutlet, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly navItems: readonly any[] = [
    { label: 'Wedding', slug: 'wedding' },
    { label: 'Birthday', slug: 'birthday' },
    { label: 'Baby Shower', slug: 'baby-shower' },
    { label: 'Engagement', slug: 'engagement' },
  ];

  readonly otherItems: readonly NavItem[] = [
    { label: 'Housewarming', slug: 'housewarming' },
    { label: 'Anniversary', slug: 'anniversary' },
    { label: 'Naming Ceremony', slug: 'naming-ceremony' },
    { label: 'Save The Date', slug: 'save-the-date' },
    { label: 'Festive & Corporate', slug: 'festive-corporate' },
  ];

  readonly whatsappUrl = 'https://wa.me/?text=Hello%20MyPrachar%20Invitation';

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
