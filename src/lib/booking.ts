export type Telegram = { name: string; phone: string; date: string; riders: string; experience: string; ride: string };
// Only the owner's confirmed number belongs here. Never substitute a sample number.
export const clubWhatsApp: string = '9647707147676';
export function whatsappUrl(number: string, message: string): string | null {
 const digits = number.replace(/[\s()+-]/g, '');
 if (!/^[1-9]\d{6,14}$/.test(digits)) return null;
 return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
export function telegramMessage(data: Telegram, labels: { name: string; phone: string; date: string; riders: string; experience: string; to: string }): string {
 return `${labels.to}\n\n${labels.name}: ${data.name.trim()}\n${labels.phone}: ${data.phone.trim()}\n${labels.date}: ${data.date}\n${labels.riders}: ${data.riders}\n${labels.experience}: ${data.experience}${data.ride ? `\n${data.ride}` : ''}`;
}
