/**
 * WhatsApp click-to-chat links with professional, pre-filled messages.
 * One number for the whole site: +91 93222 32899.
 */
export const WHATSAPP_NUMBER = '919322232899';

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const SIGN_OFF = 'Thank you.';

/** General enquiry (floating button, footer). Adds the page the visitor was on. */
export function generalEnquiryMessage(pageTitle?: string, pageUrl?: string): string {
  const lines = ['Hello Parmar Properties,', ''];
  if (pageTitle) {
    lines.push(`I was viewing "${pageTitle}" on your website and would like to speak with a property advisor.`);
  } else {
    lines.push('I would like to speak with a property advisor about buying, selling or leasing in Mumbai.');
  }
  lines.push('Please call me back at a convenient time.');
  if (pageUrl) lines.push('', `Page: ${pageUrl}`);
  lines.push('', SIGN_OFF);
  return lines.join('\n');
}

/** Enquiry about one project. */
export function projectEnquiryMessage(p: {
  title: string;
  location?: string;
  configuration?: string;
  url?: string;
}): string {
  const where = p.location ? `, ${p.location}` : '';
  const lines = [
    'Hello Parmar Properties,',
    '',
    `I am interested in ${p.title}${where}.`,
  ];
  if (p.configuration) lines.push(`Configuration: ${p.configuration}`);
  lines.push(
    '',
    'Please share:',
    '• Price list and current offers',
    '• Floor plans and brochure',
    '• Possession / OC status',
    '• Site visit availability',
  );
  if (p.url) lines.push('', `Project page: ${p.url}`);
  lines.push('', SIGN_OFF);
  return lines.join('\n');
}

/** Consultation request (header button). */
export const CONSULTATION_MESSAGE = [
  'Hello Parmar Properties,',
  '',
  'I would like to schedule a consultation with a property advisor.',
  'My requirement: (Buy / Rent / Resale / Commercial)',
  'Preferred location: ',
  'Budget: ',
  '',
  SIGN_OFF,
].join('\n');
