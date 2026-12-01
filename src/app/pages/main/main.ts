import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgbAccordionModule, NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import {
  CATEGORIES,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  INVITATION_TEMPLATES,
  InvitationTemplate,
  PROCESS_STEPS,
} from '../../data/invitation-catalog.data';
import { buildTemplateShareUrl, buildWhatsAppUrl } from '../../shared/whatsapp';
import { OrnateHeading } from '../../shared/ornate-heading/ornate-heading';

@Component({
  imports: [RouterLink, NgbAccordionModule, NgbCarouselModule, OrnateHeading],
  selector: 'app-main',
  styleUrl: './main.scss',
  templateUrl: './main.html',
})
export class Main {
  private readonly router = inject(Router);
  readonly categories = CATEGORIES;
  readonly templates = INVITATION_TEMPLATES;
  readonly processSteps = PROCESS_STEPS;
  readonly reviews = CUSTOMER_REVIEWS;
  readonly reviewSlides = Array.from(
    { length: Math.ceil(this.reviews.length / 2) },
    (_, i) => this.reviews.slice(i * 2, i * 2 + 2)
  );
  readonly faqs = FAQ_ITEMS;

  readonly initialCategoryLimit = 4;
  readonly expandedCategories = signal<ReadonlySet<string>>(new Set());

  private readonly mainCategorySlugs = new Set(['wedding', 'birthday', 'baby-shower', 'engagement']);

  readonly catalogGroups = computed(() => {
    const expanded = this.expandedCategories();
    return this.categories.map((cat) => {
      const items =
        cat.slug === 'other'
          ? this.templates.filter((item) => !this.mainCategorySlugs.has(item.category))
          : this.templates.filter((item) => item.category === cat.slug);
      const isExpanded = expanded.has(cat.slug);
      return {
        ...cat,
        totalCount: items.length,
        hasMore: items.length > this.initialCategoryLimit,
        isExpanded,
        visibleItems: isExpanded ? items : items.slice(0, this.initialCategoryLimit),
      };
    });
  });

  readonly generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello! I would like to order a custom digital invitation.'
  );

  toggleCategoryExpand(slug: string): void {
    this.expandedCategories.update((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  }

  authorInitials(name: string): string {
    return name
      .split(/\s+/)
      .filter((part) => /^[A-Za-z]/.test(part))
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  openCategoryCard(categorySlug: string, item: InvitationTemplate): void {
    this.router.navigate(['/' + categorySlug], {
      queryParams: { card: item.id },
    });
  }

  getShareUrl(item: InvitationTemplate): string {
    return buildTemplateShareUrl(item);
  }
}
