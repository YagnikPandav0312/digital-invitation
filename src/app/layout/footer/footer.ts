import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { buildWhatsAppUrl } from '../../shared/whatsapp';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  readonly currentYear = new Date().getFullYear();

  readonly categoryLinks = [
    { label: 'Wedding Invitation', link: '/wedding' },
    { label: 'Birthday Invitation', link: '/birthday' },
    { label: 'Baby Shower', link: '/baby-shower' },
    { label: 'Engagement', link: '/engagement' },
    { label: 'Other Ceremonies', link: '/other' },
  ];

  readonly ceremonyLinks = [
    { label: 'Housewarming & Vastu', link: '/other' },
    { label: 'Anniversary Jubilee', link: '/other' },
    { label: 'Naming Ceremony', link: '/other' },
    { label: 'Festive & Corporate', link: '/other' },
  ];

  readonly supportLinks = [
    { label: 'Signature Gallery', fragment: 'catalog' },
    { label: 'How It Works', fragment: 'how-it-works' },
    { label: 'FAQs & Turnaround', fragment: 'faq' },
  ];

  readonly highlights = ['24h Delivery', '4K & 1080p HD', 'No Watermark'];

  readonly whatsappUrl = buildWhatsAppUrl(
    'Hello DigitalInvitation! I want to inquire about an invite.'
  );
}
