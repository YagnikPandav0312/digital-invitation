import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { INVITATION_TEMPLATES, InvitationTemplate } from '../../data/invitation-catalog.data';
import { buildTemplateOrderUrl, buildTemplateShareUrl } from '../whatsapp';

interface DetailSlide {
  label: string;
  eyebrow: string;
  headline: string;
  caption: string;
  bg: string;
}

@Component({
  selector: 'app-category-catalog',
  imports: [RouterLink],
  templateUrl: './category-catalog.html',
  styleUrl: './category-catalog.scss',
})
export class CategoryCatalog {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly categorySlug = input.required<
    'wedding' | 'birthday' | 'baby-shower' | 'engagement' | 'other'
  >();
  readonly title = input.required<string>();
  readonly sectionTitle = input.required<string>();

  readonly pdfOnly = signal(false);
  readonly activeSlideIndex = signal(0);

  private readonly mainCategorySlugs = new Set([
    'wedding',
    'birthday',
    'baby-shower',
    'engagement',
  ]);

  private readonly selectedCardId = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('card'))),
    { initialValue: null }
  );

  constructor() {
    effect(() => {
      this.selectedCardId();
      this.activeSlideIndex.set(0);
    });
  }

  readonly categoryTemplates = computed(() => {
    const slug = this.categorySlug();
    if (slug === 'other') {
      return INVITATION_TEMPLATES.filter((item) => !this.mainCategorySlugs.has(item.category));
    }
    return INVITATION_TEMPLATES.filter((item) => item.category === slug);
  });

  readonly visibleTemplates = computed(() => {
    const items = this.categoryTemplates();
    if (!this.pdfOnly()) {
      return items;
    }
    return items.filter((item) => item.format === 'E-Card / PDF');
  });

  readonly selectedCard = computed(() => {
    const id = this.selectedCardId();
    if (!id) {
      return null;
    }
    return this.categoryTemplates().find((item) => item.id === id) ?? null;
  });

  readonly previewSlides = computed<DetailSlide[]>(() => {
    const item = this.selectedCard();
    if (!item) {
      return [];
    }
    const { bgFrom, bgTo } = item.palette;
    return [
      {
        label: 'Cover',
        eyebrow: item.sampleHeadline,
        headline: item.sampleCoupleOrHost,
        caption: item.sampleDate,
        bg: `linear-gradient(155deg, ${bgFrom}, ${bgTo})`,
      },
      {
        label: 'Theme',
        eyebrow: item.categoryLabel,
        headline: item.themeStyle,
        caption: item.sampleDate,
        bg: `linear-gradient(165deg, ${bgTo}, ${bgFrom})`,
      },
      {
        label: 'Languages',
        eyebrow: item.format,
        headline: item.languages.join(' • '),
        caption: item.durationOrPages,
        bg: `linear-gradient(145deg, ${bgFrom}, ${bgTo})`,
      },
      {
        label: 'Included',
        eyebrow: '24-Hour Delivery',
        headline: item.deliverables[0] ?? 'WhatsApp Ready',
        caption: item.deliverables[1] ?? item.format,
        bg: `linear-gradient(160deg, ${bgTo}, ${bgFrom})`,
      },
    ];
  });

  selectSlide(index: number): void {
    this.activeSlideIndex.set(index);
  }

  selectCard(item: InvitationTemplate): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { card: item.id },
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  clearSelectedCard(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
    });
  }

  togglePdfFilter(): void {
    this.pdfOnly.update((prev) => !prev);
  }

  getOrderUrl(item: InvitationTemplate): string {
    return buildTemplateOrderUrl(item);
  }

  getShareUrl(item: InvitationTemplate): string {
    return buildTemplateShareUrl(item);
  }
}
