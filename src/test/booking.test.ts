import { describe, it, expect } from 'vitest';
import { whatsappUrl, telegramMessage } from '../lib/booking';
describe('WhatsApp telegram', () => {
 it('does not send a request without a club number', () => { expect(whatsappUrl('', 'Ride request')).toBeNull(); });
 it('opens WhatsApp with the complete message prefilled', () => {
 const labels = {to:'TO: KARZAN', name:'Name',phone:'Phone',date:'Date',riders:'Riders',experience:'Experience'};
 const text = telegramMessage({name:' Ali ',phone:'123456789',date:'2027-01-10',riders:'2',experience:'First time',ride:'The open trail'},labels);
 const url = whatsappUrl('+964 750 123 4567', text);
 expect(url).toBe('https://wa.me/9647501234567?text='+encodeURIComponent('TO: KARZAN\n\nName: Ali\nPhone: 123456789\nDate: 2027-01-10\nRiders: 2\nExperience: First time\nThe open trail'));
 });
});
