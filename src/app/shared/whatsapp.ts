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
