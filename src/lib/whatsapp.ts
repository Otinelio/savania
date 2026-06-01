export const WHATSAPP_NUMBER = "22890000000"; // Replace with real number

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(n: number): string {
  return new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
}
