import { clinicConfig } from "@/config/clinic";

export interface AppointmentPayload {
  name: string;
  phone: string;
  preferredDate: string;
  service: string;
  message?: string;
}

/**
 * Builds a clean wa.me link without '+' in the phone number.
 */
export function buildWhatsAppUrl(text: string): string {
  const cleanNumber = clinicConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Default WhatsApp chat link for header, hero, and floating button.
 */
export function getDefaultWhatsAppUrl(): string {
  return buildWhatsAppUrl(clinicConfig.whatsappDefaultMessage);
}

/**
 * Formats an appointment booking request into a readable WhatsApp message.
 */
export function buildAppointmentWhatsAppUrl(data: AppointmentPayload): string {
  const formattedDate = formatReadableDate(data.preferredDate);
  const lines = [
    `Hello ${clinicConfig.clinicName},`,
    `I would like to book an appointment:`,
    ``,
    `*Name:* ${data.name.trim()}`,
    `*Mobile:* ${data.phone.trim()}`,
    `*Preferred Date:* ${formattedDate}`,
    `*Service:* ${data.service}`,
  ];

  if (data.message && data.message.trim().length > 0) {
    lines.push(`*Notes:* ${data.message.trim()}`);
  }

  lines.push(``, `Please confirm available time slots. Thank you!`);
  return buildWhatsAppUrl(lines.join("\n"));
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
