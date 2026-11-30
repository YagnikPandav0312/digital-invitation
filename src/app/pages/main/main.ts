import { Component, computed, HostListener, signal } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import {
  CATEGORIES,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  INVITATION_TEMPLATES,
  InvitationTemplate,
  PROCESS_STEPS,
} from '../../data/invitation-catalog.data';
import { buildWhatsAppShareUrl, buildWhatsAppUrl } from '../../shared/whatsapp';
import { OrnateHeading } from '../../shared/ornate-heading/ornate-heading';

@Component({
  imports: [NgbAccordionModule, OrnateHeading],
  selector: 'app-layout',
  styleUrl: './main.scss',
  templateUrl: './main.html',
})
export class Main {
  readonly categories = CATEGORIES;
  readonly templates = INVITATION_TEMPLATES;
  readonly processSteps = PROCESS_STEPS;
  readonly reviews = CUSTOMER_REVIEWS;
  readonly faqs = FAQ_ITEMS;

  readonly initialCategoryLimit = 4;
  readonly expandedCategories = signal<ReadonlySet<string>>(new Set());

  readonly selectedTemplate = signal<InvitationTemplate | null>(null);
  readonly includeVoiceover = signal(false);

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

  openPreview(template: InvitationTemplate): void {
    this.selectedTemplate.set(template);
    this.includeVoiceover.set(false);
  }

  closePreview(): void {
    this.selectedTemplate.set(null);
  }

  discountPercent(item: InvitationTemplate): number {
    return Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
  }

  authorInitials(name: string): string {
    return name
      .split(/\s+/)
      .filter((part) => /^[A-Za-z]/.test(part))
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  getOrderUrl(item: InvitationTemplate, withCustomOptions = false): string {
    const voiceoverNote =
      withCustomOptions && this.includeVoiceover() ? ' with custom voiceover' : '';
    const message = `Hello! I'm interested in "${item.title}" (${item.format}, ₹${item.price})${voiceoverNote}. Please share next steps.`;
    return buildWhatsAppUrl(message);
  }

  getShareUrl(item: InvitationTemplate): string {
    const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareText = [
      `Check out this "${item.title}" digital invitation (${item.categoryLabel} • ${item.format}) for ₹${item.price}!`,
      `Theme: ${item.themeStyle}`,
      pageUrl ? `View here: ${pageUrl}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return buildWhatsAppShareUrl(shareText);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedTemplate()) {
      this.closePreview();
    }
  }
}
