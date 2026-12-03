/**
 * Developers Parmar Properties works with (same partners as the About page on
 * www.parmarproperties.in). Listings are matched to a developer by the
 * "Developer name" typed in the admin: any alias contained in it counts.
 *
 * `top: true` developers appear in the homepage "Top Developers" strip.
 */
export interface Developer {
  slug: string;
  name: string;
  /** Lower-case fragments that identify this developer in `developer_name`. */
  aliases: string[];
  /** Path under /public, or undefined to show the name as a wordmark. */
  logo?: string;
  /** Extra scale for logo files with wide transparent padding (same as the main site). */
  logoScale?: string;
  tagline: string;
  description: string;
  website?: string;
  top: boolean;
}

export const DEVELOPERS: Developer[] = [
  {
    slug: 'godrej-properties',
    name: 'Godrej Properties',
    aliases: ['godrej'],
    logo: '/developers/godrej.webp',
    logoScale: 'scale-[1.9]',
    tagline: 'Real estate arm of the Godrej Group',
    description:
      'Godrej Properties brings the Godrej Group’s legacy of trust to residential and commercial real estate across India. In South Mumbai its projects include Godrej Trilogy in Worli and Godrej Avenue Eleven in Mahalaxmi.',
    website: 'https://www.godrejproperties.com',
    top: true,
  },
  {
    slug: 'lodha',
    name: 'Lodha',
    aliases: ['lodha', 'macrotech'],
    logo: '/developers/lodha.webp',
    logoScale: 'scale-[1.3]',
    tagline: 'Macrotech Developers',
    description:
      'Lodha (Macrotech Developers) is one of Mumbai’s largest residential developers, known for landmark towers such as World One, World View and Lodha Vista in Lower Parel.',
    website: 'https://www.lodhagroup.com',
    top: true,
  },
  {
    slug: 'rustomjee',
    name: 'Rustomjee',
    aliases: ['rustomjee', 'keystone'],
    logo: '/developers/rustomjee.webp',
    logoScale: 'scale-[1.6]',
    tagline: 'Keystone Realtors',
    description:
      'Rustomjee (Keystone Realtors) is a Mumbai developer with a strong record in redevelopment and on-time Occupation Certificates, including Rustomjee Crown in Prabhadevi.',
    website: 'https://www.rustomjee.com',
    top: true,
  },
  {
    slug: 'kalpataru',
    name: 'Kalpataru',
    aliases: ['kalpataru'],
    logo: '/developers/kalpataru.png',
    tagline: 'Kalpataru Group',
    description:
      'Kalpataru is a Mumbai-based developer of premium residences, townships and commercial spaces, including Kalpataru Oceana in Prabhadevi.',
    website: 'https://www.kalpataru.com',
    top: true,
  },
  {
    slug: 'piramal-realty',
    name: 'Piramal Realty',
    aliases: ['piramal'],
    logo: '/developers/piramal.png',
    tagline: 'Piramal Group',
    description:
      'Piramal Realty, part of the Piramal Group, develops design-led residences in Mumbai, including Piramal Mahalaxmi and Piramal Aranya in Byculla.',
    website: 'https://www.piramalrealty.com',
    top: true,
  },
  {
    slug: 'birla-estates',
    name: 'Birla Estates',
    aliases: ['birla'],
    logo: '/developers/birla.png',
    tagline: 'Aditya Birla Group',
    description:
      'Birla Estates is the real estate business of the Aditya Birla Group. Its South Mumbai project Birla Niyaara in Worli is a large mixed-use development.',
    website: 'https://www.birlaestates.com',
    top: true,
  },
  {
    slug: 'mahindra-lifespaces',
    name: 'Mahindra Lifespaces',
    aliases: ['mahindra'],
    tagline: 'Mahindra Group',
    description:
      'Mahindra Lifespaces is the real estate and infrastructure business of the Mahindra Group, with Mahindra BeaconHill in Mahalaxmi among its South Mumbai projects.',
    website: 'https://www.mahindralifespaces.com',
    top: true,
  },
  {
    slug: 'prestige-group',
    name: 'Prestige Group',
    aliases: ['prestige'],
    logo: '/developers/prestige.png',
    logoScale: 'scale-[1.4]',
    tagline: 'Prestige Estates Projects',
    description:
      'Prestige Group is one of India’s leading developers. In Mumbai it is building Prestige Nautilus on Dr Annie Besant Road, Worli.',
    website: 'https://www.prestigeconstructions.com',
    top: true,
  },
  {
    slug: 'runwal',
    name: 'Runwal',
    aliases: ['runwal'],
    logo: '/developers/runwal.webp',
    logoScale: 'scale-[1.5]',
    tagline: 'Runwal Group',
    description:
      'Runwal is a Mumbai developer of residential towers, townships and retail. Its Worli project Runwal Raaya is a sea-facing luxury development.',
    website: 'https://www.runwalrealty.com',
    top: true,
  },
  {
    slug: 'larsen-and-toubro-realty',
    name: 'L&T Realty',
    aliases: ['l&t', 'larsen'],
    logo: '/developers/lnt.png',
    tagline: 'Larsen & Toubro',
    description:
      'L&T Realty is the real estate arm of Larsen & Toubro, bringing L&T’s engineering standards to residential and commercial projects in Mumbai.',
    website: 'https://www.lntrealty.com',
    top: true,
  },
  {
    slug: 'embassy-group',
    name: 'Embassy Group',
    aliases: ['embassy'],
    tagline: 'Embassy Developments',
    description:
      'Embassy Group is a leading Bengaluru developer that has entered Mumbai’s ultra-luxury market with Embassy Citadel in Worli.',
    website: 'https://www.embassyindia.com',
    top: false,
  },
  {
    slug: 'peninsula-land',
    name: 'Peninsula Land',
    aliases: ['peninsula'],
    logo: '/developers/peninsula.webp',
    logoScale: 'scale-[1.4]',
    tagline: 'Ashok Piramal Group',
    description: 'Peninsula Land is a Mumbai developer of residential and commercial projects, including Salsette 27 in Byculla.',
    top: false,
  },
  {
    slug: 'sugee',
    name: 'Sugee Group',
    aliases: ['sugee'],
    logo: '/developers/sugee.webp',
    logoScale: 'scale-[1.5]',
    tagline: 'Sugee Developers',
    description: 'Sugee Group develops residential and redevelopment projects across South and Central Mumbai.',
    top: false,
  },
  {
    slug: 'bhoomi',
    name: 'Bhoomi Group',
    aliases: ['bhoomi'],
    logo: '/developers/bhoomi.webp',
    logoScale: 'scale-[1.4]',
    tagline: 'Bhoomi Group',
    description: 'Bhoomi Group develops residential projects across Mumbai.',
    top: false,
  },
  {
    slug: 'avighna',
    name: 'Avighna India',
    aliases: ['avighna'],
    logo: '/developers/avighna.webp',
    tagline: 'Avighna India Ltd',
    description: 'Avighna India develops luxury residences in Mumbai, including towers in the Lower Parel area.',
    top: false,
  },
  {
    slug: 'avhad',
    name: 'Avhad Group',
    aliases: ['avhad'],
    logo: '/developers/avhad.webp',
    tagline: 'Avhad Group',
    description: 'Avhad Group develops residential and redevelopment projects in Mumbai.',
    top: false,
  },
];

export const TOP_DEVELOPERS = DEVELOPERS.filter((d) => d.top);

export function developerBySlug(slug: string): Developer | undefined {
  return DEVELOPERS.find((d) => d.slug === slug);
}

/** Finds the developer a listing belongs to from its free-text developer name. */
export function developerForName(name: string | undefined | null): Developer | undefined {
  if (!name) return undefined;
  const n = name.toLowerCase();
  return DEVELOPERS.find((d) => d.aliases.some((a) => n.includes(a)));
}

export function developerPath(d: Developer): string {
  return `/developers/${d.slug}`;
}
