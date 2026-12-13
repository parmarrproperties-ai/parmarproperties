'use client';

/**
 * Site header. Same design as the main site (www.parmarproperties.in): logo, fonts,
 * sizes, scroll behaviour and mobile drawer. The menu items are the listing site's own.
 */
import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { withBasePath } from '@/lib/base-path';
import { CONSULTATION_MESSAGE, whatsappUrl } from '@/site/lib/whatsapp';

const MAIN = 'https://www.parmarproperties.in';
const INSTRUMENT: React.CSSProperties = { fontFamily: "var(--font-instrument), 'Instrument Sans', sans-serif" };
const INTER: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

/** Locations shown in the header dropdown. Each opens the catalogue filtered to that area. */
export const HEADER_LOCATIONS = ['Worli', 'Byculla', 'Mahalaxmi', 'Lower Parel', 'Prabhadevi', 'Malabar Hill', 'Tardeo'];

type NavItem = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string }[];
};

const navigation: NavItem[] = [
  { id: 'new-launches', label: 'New Launches', href: '/properties?tab=new-launches' },
  {
    id: 'buy',
    label: 'Buy',
    href: '/properties?tab=buy',
    children: [
      { label: 'All properties for sale', href: '/properties?tab=buy' },
      { label: 'New Launches', href: '/properties?tab=new-launches' },
      { label: 'Luxury Collection', href: '/properties?tab=luxury-collection' },
      { label: 'Resale', href: '/properties?tab=resale' },
    ],
  },
  { id: 'resale', label: 'Resale', href: '/properties?tab=resale' },
  { id: 'rent', label: 'Rent', href: '/properties?tab=rent' },
  { id: 'commercials', label: 'Commercial', href: '/commercials' },
  {
    id: 'locations',
    label: 'Locations',
    href: '/locations',
    children: [
      ...HEADER_LOCATIONS.map((name) => ({
        label: name,
        href: `/properties?location=${encodeURIComponent(name)}`,
      })),
      { label: 'All locations', href: '/locations' },
    ],
  },
  { id: 'developers', label: 'Developers', href: '/developers' },
  { id: 'blogs', label: 'Blogs', href: `${MAIN}/blog`, external: true },
  { id: 'intelligence', label: 'Insights', href: '/market-intelligence' },
];

const ctaButton = {
  label: 'Schedule Consultation',
  href: whatsappUrl(CONSULTATION_MESSAGE),
};

function isLinkActive(id: string, pathname: string | null, tab: string | null): boolean {
  if (!pathname) return false;
  if (id === 'home') return pathname === '/';
  if (pathname.startsWith('/properties')) {
    if (id === 'new-launches') return tab === 'new-launches';
    if (id === 'resale') return tab === 'resale';
    if (id === 'rent') return tab === 'rent';
    if (id === 'buy') return !tab || tab === 'buy' || tab === 'luxury-collection';
    return false;
  }
  if (id === 'developers') return pathname.startsWith('/developers');
  if (id === 'commercials') return pathname.startsWith('/commercials');
  if (id === 'locations') return pathname.startsWith('/locations');
  if (id === 'intelligence') return pathname.startsWith('/market-intelligence');
  return false;
}

/** Internal links use next/link; the Blogs link goes to the main site. */
function NavLinkEl({
  item,
  children,
  ...rest
}: { item: NavItem; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  if (item.external) {
    return (
      <a href={item.href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} {...rest}>
      {children}
    </Link>
  );
}

function NavbarContent() {
  const pathname = usePathname();
  const tab = useSearchParams()?.get('tab') ?? null;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  // Same as the main site: hide while scrolling down, show again when scrolling up.
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y <= 0) setIsHidden(false);
        else if (y > lastScrollY && y > 100) setIsHidden(true);
        else if (y < lastScrollY) setIsHidden(false);
        lastScrollY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
    <header
      data-mobile-menu-open={isMobileMenuOpen ? 'true' : 'false'}
      className={`box-border caret-transparent text-sm min-h-[auto] min-w-[auto] fixed no-underline not-italic font-['Instrument_Sans'] z-[100] top-0 inset-x-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isHidden ? 'opacity-0 pointer-events-none -translate-y-4' : 'opacity-100 pointer-events-auto translate-y-0'
      } bg-white/95 backdrop-blur-md shadow-sm`}
    >
      <div className="box-border caret-transparent w-full max-w-[1920px] no-underline mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="flex justify-between items-center box-border caret-transparent text-neutral-900 leading-[11.5px] min-h-[64px] relative no-underline z-[100] md:leading-[1.5] md:min-h-[75px] w-full">
          <div className="relative z-10">
            <div className="flex items-center py-[5px]">
              <a
                href={MAIN + '/'}
                className="flex items-center transition-opacity duration-200 hover:opacity-80"
                aria-label="Go to home page"
              >
                <img
                  src={withBasePath('/brand/parmar-properties-logo.webp')}
                  width={1308}
                  height={508}
                  alt="Parmar Properties"
                  className="h-[54px] md:h-[68px] xl:ml-[80px] w-auto object-contain object-left pointer-events-none"
                />
              </a>
            </div>
          </div>

          <nav className="box-border caret-transparent gap-x-[normal] hidden text-[10px] leading-[11.5px] min-h-0 min-w-0 gap-y-[normal] no-underline ml-auto xl:gap-x-5 2xl:gap-x-9 xl:flex xl:text-[6.66667px] xl:leading-[7.66667px] xl:min-h-[auto] xl:min-w-[auto] xl:gap-y-[26.6667px]">
            {navigation.map((link) => {
              const active = isLinkActive(link.id, pathname, tab);
              return (
                <div
                  key={link.id}
                  className="group relative uppercase items-center box-border caret-transparent gap-x-2.5 flex text-lg font-medium leading-[22.5px] min-h-0 min-w-0 gap-y-2.5 no-underline md:gap-x-[6.66667px] md:text-[13.3333px] md:leading-[16.6667px] md:min-h-[auto] md:min-w-[auto] md:gap-y-[6.66667px]"
                >
                  <NavLinkEl
                    item={link}
                    className="flex items-center gap-1 text-[15px] font-semibold text-neutral-900 transition-colors duration-200 py-2 whitespace-nowrap"
                    aria-haspopup={link.children ? 'true' : undefined}
                  >
                    <span className="relative">
                      {link.label}
                      <span
                        className={`absolute -bottom-1 left-0 h-0.5 bg-[#C5282F] transition-all duration-300 ${
                          active ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      ></span>
                    </span>
                    {link.children ? (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    ) : null}
                  </NavLinkEl>
                  {link.children ? (
                    <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block z-[110]">
                      <ul className="min-w-[220px] bg-white border border-neutral-200 shadow-xl py-2 normal-case">
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block px-4 py-2 text-[14px] font-medium text-neutral-800 hover:bg-neutral-100 hover:text-[#C5282F]"
                              style={INSTRUMENT}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex justify-end items-center relative z-[9999] pointer-events-auto xl:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu control"
              className="items-center z-50 bg-transparent caret-transparent flex flex-col text-[10px] h-[30px] justify-center leading-[11.5px] min-h-[auto] min-w-[auto] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black relative no-underline w-[30px] border p-0 border-transparent xl:hidden"
            >
              <span className={`bg-neutral-900 box-border caret-transparent block text-[10px] h-px leading-[11.5px] absolute no-underline w-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45' : '-translate-y-[5px]'}`}></span>
              <span className={`bg-neutral-900 box-border caret-transparent block text-[10px] h-px leading-[11.5px] absolute no-underline w-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45' : 'translate-y-[5px]'}`}></span>
            </button>
          </div>
        </div>
      </div>
    </header>

      {/* Mobile drawer: identical to the main site */}
      <div
        className={`fixed inset-0 bg-white z-[90] transition-all duration-300 xl:hidden flex flex-col pt-28 px-8 pb-10 not-italic ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col flex-1 gap-5 mt-2 overflow-y-auto max-h-[70vh]">
          {navigation.map((link, index) => (
            <div key={link.id} className="flex flex-col border-b border-neutral-100 last:border-0 pb-3 last:pb-0">
              <NavLinkEl
                item={link}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`uppercase flex items-center justify-between text-black text-[22px] font-normal tracking-normal no-underline hover:text-black/60 transition-all duration-300 py-2 ${
                  isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${isMobileMenuOpen ? 100 + index * 50 : 0}ms`, ...INTER }}
              >
                <span>{link.label}</span>
              </NavLinkEl>
              {link.id === 'locations' && link.children ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="px-3 py-1.5 border border-neutral-300 text-[14px] text-neutral-800 hover:border-[#C5282F] hover:text-[#C5282F]"
                      style={INTER}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <div
          className={`mt-auto w-full transition-all duration-500 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          style={{ transitionDelay: `${isMobileMenuOpen ? 100 + navigation.length * 50 : 0}ms` }}
        >
          <a
            href={ctaButton.href}
            className="uppercase w-full md:w-auto md:px-16 flex items-center justify-center bg-[#0F0F0F] text-white font-medium text-[17px] py-[18px] rounded-full hover:bg-black transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {ctaButton.label}
          </a>
        </div>
      </div>
    </>
  );
}

/** useSearchParams needs a Suspense boundary; the fallback is the same bar with just the logo. */
export function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="fixed top-0 inset-x-0 z-[100] bg-white/95 backdrop-blur-md shadow-sm">
          <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
            <div className="flex items-center min-h-[64px] md:min-h-[75px] py-[5px]">
              <img
                src={withBasePath('/brand/parmar-properties-logo.webp')}
                width={1308}
                height={508}
                alt="Parmar Properties"
                className="h-[54px] md:h-[68px] xl:ml-[80px] w-auto object-contain object-left"
              />
            </div>
          </div>
        </header>
      }
    >
      <NavbarContent />
    </Suspense>
  );
}
