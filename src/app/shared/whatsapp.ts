export interface ShareableTemplate {
  title: string;
  categoryLabel: string;
  format: string;
  price: number;
  themeStyle: string;
}

export const WHATSAPP_NUMBER = '918238178837';

/**
 * Builds a WhatsApp click-to-chat URL with the studio number and a prefilled message.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a WhatsApp share URL so users can forward an invite template to any contact or group.
 */
export function buildWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a prefilled WhatsApp order link for an invitation template.
 */
export function buildTemplateOrderUrl(item: ShareableTemplate): string {
  const message = `Hello! I'm interested in "${item.title}" (${item.format}, ₹${item.price}). Please share next steps.`;
  return buildWhatsAppUrl(message);
}

/**
 * Builds a prefilled WhatsApp share link for an invitation template.
 */
export function buildTemplateShareUrl(item: ShareableTemplate): string {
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
