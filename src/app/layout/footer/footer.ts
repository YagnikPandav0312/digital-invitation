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
    { label: 'Wedding Invitations', slug: 'wedding' },
    { label: 'Birthday Invitations', slug: 'birthday' },
    { label: 'Baby Shower / Godh Bharai', slug: 'baby-shower' },
    { label: 'Engagement & Ring Ceremony', slug: 'engagement' },
    { label: 'Save The Date Reels', slug: 'save-the-date' },
  ];

  readonly ceremonyLinks = [
    { label: 'Housewarming / Vastu', slug: 'housewarming' },
    { label: 'Anniversary Jubilee', slug: 'anniversary' },
    { label: 'Naming Ceremony', slug: 'naming-ceremony' },
    { label: 'Festive & Corporate', slug: 'festive-corporate' },
  ];

  readonly whatsappUrl = buildWhatsAppUrl(
    'Hello DigitalInvitation! I want to inquire about an invite.'
  );
}
