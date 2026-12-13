'use client';

import React from 'react';
import Link from 'next/link';
import Image from '@/components/ui/image';
import { ArrowRight, Rocket, Building2, CalendarClock, KeyRound, BookOpen, MapPin } from 'lucide-react';
import { PropertyCard } from '@/site/components/property/PropertyCard';
import { ScrollReveal } from '@/site/components/ui/ScrollReveal';
import type { Property } from '@/site/types/property';
import type { CommercialProperty } from '@/site/data/commercials';
import { TOP_DEVELOPERS, developerForName, developerPath, type Developer } from '@/site/data/developers';

const MAIN_SITE = 'https://www.parmarproperties.in';

/* ------------------------------------------------------------------ */
/* Newly launched projects: dark band, shown above all other projects. */
/* ------------------------------------------------------------------ */
export function NewLaunchesSpotlight({ properties }: { properties: Property[] }) {
  const launches = properties.filter((p) => p.isNewLaunch && p.listingType !== 'rental').slice(0, 6);
  if (launches.length === 0) return null;
  return (
    <section id="new-launches" className="bg-[#15181A] text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-6 border-b border-white/15 gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#C5282F] text-[10px] uppercase tracking-[0.25em] font-bold mb-3">
                <Rocket className="w-3.5 h-3.5" aria-hidden="true" /> Just Launched
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light">Newly Launched Projects</h2>
              <p className="text-sm text-white/70 mt-2 max-w-2xl">
                The latest MahaRERA-registered launches in South Mumbai. Launch-phase pricing and the best choice of
                floors and views are available now.
              </p>
            </div>
            <Link
              href="/properties?tab=new-launches"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#15181A] hover:bg-[#C5282F] hover:text-white text-xs uppercase tracking-wider font-semibold transition-colors shrink-0"
            >
              <span>All new launches</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {launches.map((property, idx) => (
            <ScrollReveal key={property.id} animation="fade-up" delay={(idx % 3) * 120} className="h-full">
              <PropertyCard property={property} priority={idx < 3} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Commercial properties: separate block with Buy / Pre-Lease / Rent.  */
/* ------------------------------------------------------------------ */
const DEALS = [
  { tab: 'buy', dealType: 'buy', label: 'Buy Office / Retail', text: 'Own Grade-A offices, showrooms and retail.', icon: Building2 },
  { tab: 'pre-lease', dealType: 'pre_lease', label: 'Pre-Leased', text: 'Assets with tenants in place and rental yield from day one.', icon: CalendarClock },
  { tab: 'rent', dealType: 'rent', label: 'Rent / Lease', text: 'Offices and shops to lease across South Mumbai and BKC.', icon: KeyRound },
] as const;

export function CommercialSpotlight({ commercials }: { commercials: CommercialProperty[] }) {
  return (
    <section id="commercial" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#CFD1CA]">
      <ScrollReveal animation="fade-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-6 border-b border-[#CFD1CA] gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] font-extrabold text-[#C5282F] mb-1 block">
              Offices · Retail · Pre-leased
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#15181A]">Commercial Properties</h2>
            <p className="text-sm text-[#5B605F] mt-2 max-w-2xl">
              A separate desk for business owners and investors: offices, showrooms and pre-leased assets to buy or lease.
            </p>
          </div>
          <Link
            href="/commercials"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C5282F] hover:bg-[#A31D23] text-white text-xs uppercase tracking-wider font-semibold transition-colors shrink-0"
          >
            <span>View commercial</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DEALS.map((d, idx) => {
          const Icon = d.icon;
          const count = commercials.filter((c) => c.dealType === d.dealType).length;
          return (
            <ScrollReveal key={d.tab} animation="fade-up" delay={idx * 100} className="h-full">
              <Link
                href={`/commercials?tab=${d.tab}`}
                className="group h-full flex flex-col justify-between bg-[#F7F7F4] border border-[#CFD1CA] hover:border-[#15181A] p-6 transition-colors"
              >
                <div>
                  <Icon className="w-7 h-7 text-[#C5282F] mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-[#15181A] group-hover:text-[#C5282F]">{d.label}</h3>
                  <p className="text-sm text-[#5B605F] mt-1">{d.text}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#15181A]">
                  {count > 0 ? `${count} listing${count === 1 ? '' : 's'}` : 'Enquire for options'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>

      {commercials.length > 0 ? (
        <ul className="mt-8 divide-y divide-[#CFD1CA] border-y border-[#CFD1CA]">
          {commercials.slice(0, 4).map((c) => (
            <li key={c.id}>
              <Link
                href={`/commercials?tab=${c.dealType === 'pre_lease' ? 'pre-lease' : c.dealType}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 text-sm hover:text-[#C5282F]"
              >
                <span className="font-semibold text-[#15181A]">{c.title}</span>
                <span className="flex items-center gap-4 text-[#5B605F]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C5282F]" aria-hidden="true" />
                    {c.location || c.subLocation}
                  </span>
                  <span className="font-bold text-[#15181A]">{c.priceFormatted}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Top developers (logo wall, like a portal's "Top builders").         */
/* ------------------------------------------------------------------ */
export function DeveloperLogo({ developer, className = 'h-12' }: { developer: Developer; className?: string }) {
  if (!developer.logo) {
    return (
      <span className={`flex items-center justify-center font-serif text-lg font-bold tracking-wide text-[#15181A] text-center ${className}`}>
        {developer.name}
      </span>
    );
  }
  return (
    <span className={`relative block w-full overflow-hidden ${className}`}>
      <Image src={developer.logo} alt={`${developer.name} logo`} fill sizes="200px" className={`object-contain ${developer.logoScale ?? ''}`} />
    </span>
  );
}

export function TopDevelopers({ properties }: { properties: Property[] }) {
  const counts = new Map<string, number>();
  for (const p of properties) {
    const d = developerForName(p.developerName);
    if (d) counts.set(d.slug, (counts.get(d.slug) ?? 0) + 1);
  }
  // Developers with live listings first, then the rest of the partner list.
  const list = [...TOP_DEVELOPERS].sort((a, b) => (counts.get(b.slug) ?? 0) - (counts.get(a.slug) ?? 0));

  return (
    <section id="top-developers" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#CFD1CA]">
      <ScrollReveal animation="fade-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-6 border-b border-[#CFD1CA] gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] font-extrabold text-[#C5282F] mb-1 block">
              Trusted partners
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#15181A]">Top Developers</h2>
            <p className="text-sm text-[#5B605F] mt-2 max-w-2xl">
              We work directly with Mumbai’s leading developers. Choose a developer to see their projects.
            </p>
          </div>
          <Link
            href="/developers"
            className="text-xs uppercase tracking-wider text-[#5B605F] hover:text-[#C5282F] font-bold inline-flex items-center gap-1.5"
          >
            <span>All developers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </ScrollReveal>

      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {list.map((d) => {
          const n = counts.get(d.slug) ?? 0;
          const inner = (
            <>
              <DeveloperLogo developer={d} />
              <span className="text-center">
                <span className="block text-sm font-bold text-[#15181A] group-hover:text-[#C5282F]">{d.name}</span>
                <span className="block text-[11px] text-[#5B605F]">
                  {n > 0 ? `${n} project${n === 1 ? '' : 's'} listed` : 'Projects on request'}
                </span>
              </span>
            </>
          );
          const card = 'group flex flex-col items-center justify-between gap-3 h-full bg-white border border-[#CFD1CA] p-5 transition-all';
          return (
            <li key={d.slug}>
              {/* Developers with no published project have a noindex page: no link to it. */}
              {n > 0 ? (
                <Link href={developerPath(d)} className={`${card} hover:border-[#C5282F] hover:shadow-md`}>
                  {inner}
                </Link>
              ) : (
                <div className={card}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Blogs band: links to the blog on the main site.                     */
/* ------------------------------------------------------------------ */
const BLOG_TOPICS = ['Buying', 'Investments', 'Renting', 'Selling', 'Real Estate', 'News'];

export function BlogsBand() {
  return (
    <section id="blogs" className="bg-[#F7F7F4] border-t border-[#CFD1CA] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] font-extrabold text-[#C5282F] mb-2">
            <BookOpen className="w-4 h-4" aria-hidden="true" /> Blogs &amp; guides
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#15181A]">Read the Parmar Properties Blog</h2>
          <p className="text-sm text-[#5B605F] mt-2">
            Plain-language guides on buying, selling, renting and investing in Mumbai property: stamp duty, OC and
            RERA checks, NRI rules and micro-market updates.
          </p>
          <ul className="flex flex-wrap gap-2 mt-4">
            {BLOG_TOPICS.map((t) => (
              <li key={t}>
                <span className="inline-block px-3 py-1.5 border border-[#CFD1CA] bg-white text-xs font-semibold text-[#15181A]">
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <a
          href={`${MAIN_SITE}/blog`}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#15181A] hover:bg-[#C5282F] text-white text-xs uppercase tracking-[0.2em] font-bold transition-colors shrink-0"
        >
          <span>Visit the blog</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
