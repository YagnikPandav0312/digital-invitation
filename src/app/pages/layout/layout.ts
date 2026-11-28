import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import {
  CATEGORIES,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  INVITATION_TEMPLATES,
  InvitationFormat,
  InvitationTemplate,
  PRICING_PLANS,
  PROCESS_STEPS,
  SUPPORTED_LANGUAGES,
} from '../../data/invitation-catalog.data';

@Component({
  imports: [],
  selector: 'app-layout',
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly categories = CATEGORIES;
  readonly templates = INVITATION_TEMPLATES;
  readonly processSteps = PROCESS_STEPS;
  readonly languages = SUPPORTED_LANGUAGES;
  readonly pricingPlans = PRICING_PLANS;
  readonly reviews = CUSTOMER_REVIEWS;
  readonly faqs = FAQ_ITEMS;

  readonly formats: readonly ('All' | InvitationFormat)[] = [
    'All',
    'Video Invite',
    'E-Card / PDF',
    'Caricature Video',
  ];

  readonly whatsappBaseUrl = 'https://wa.me/?text=';

  private readonly routeCategory = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('category') ?? 'all')),
    { initialValue: 'all' }
  );

  readonly activeCategory = computed(() => {
    const slug = this.routeCategory();
    return this.categories.some((cat) => cat.slug === slug) ? slug : 'all';
  });

  readonly activeCategoryLabel = computed(() => {
    return this.categories.find((cat) => cat.slug === this.activeCategory())?.label ?? 'All Invites';
  });

  readonly searchQuery = signal('');
  readonly selectedFormat = signal<'All' | InvitationFormat>('All');
  readonly sortBy = signal<'popular' | 'price-asc' | 'price-desc'>('popular');

  readonly selectedTemplate = signal<InvitationTemplate | null>(null);
  readonly selectedLanguage = signal('English');
  readonly includeVoiceover = signal(false);
  readonly openFaqId = signal<string | null>('formats');

  readonly filteredTemplates = computed(() => {
    const category = this.activeCategory();
    const format = this.selectedFormat();
    const query = this.searchQuery().trim().toLowerCase();
    const sort = this.sortBy();

    const list = this.templates.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category;
      const matchesFormat = format === 'All' || item.format === format;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.languages.some((lang) => lang.toLowerCase().includes(query));

      return matchesCategory && matchesFormat && matchesQuery;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  });

  readonly generalWhatsAppUrl =
    'https://wa.me/?text=' +
    encodeURIComponent('Hello! I would like to order a custom digital invitation.');

  selectCategory(slug: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: slug === 'all' ? {} : { category: slug },
    });
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }

  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as
      | 'popular'
      | 'price-asc'
      | 'price-desc';
    this.sortBy.set(value);
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedFormat.set('All');
    this.sortBy.set('popular');
    this.selectCategory('all');
  }

  openPreview(template: InvitationTemplate): void {
    this.selectedTemplate.set(template);
    this.selectedLanguage.set(template.languages[0] ?? 'English');
    this.includeVoiceover.set(false);
  }

  closePreview(): void {
    this.selectedTemplate.set(null);
  }

  toggleFaq(id: string): void {
    this.openFaqId.update((current) => (current === id ? null : id));
  }

  discountPercent(item: InvitationTemplate): number {
    return Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
  }

  categoryCount(slug: string): number {
    if (slug === 'all') {
      return this.templates.length;
    }
    return this.templates.filter((item) => item.category === slug).length;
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
    const lang = withCustomOptions ? this.selectedLanguage() : item.languages[0];
    const voiceoverNote =
      withCustomOptions && this.includeVoiceover() ? ' with custom voiceover' : '';
    const message = `Hello! I'm interested in "${item.title}" (${item.format}, ₹${item.price}) in ${lang}${voiceoverNote}. Please share next steps.`;
    return `${this.whatsappBaseUrl}${encodeURIComponent(message)}`;
  }

  getPlanOrderUrl(planName: string, price: string): string {
    const message = `Hello! I'd like to inquire about the "${planName}" package (${price}).`;
    return `${this.whatsappBaseUrl}${encodeURIComponent(message)}`;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedTemplate()) {
      this.closePreview();
    }
  }
}
