import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { JsonLd } from '@/site/components/seo/JsonLd';
import { DeveloperLogo } from '@/site/components/home/HomeSpotlights';
import { PropertyCard } from '@/site/components/property/PropertyCard';
import { DEVELOPERS, developerBySlug, developerForName, developerPath } from '@/site/data/developers';
import { fetchPropertyCards } from '@/site/lib/supabase/properties';
import { whatsappUrl } from '@/site/lib/whatsapp';
import { NOINDEX, breadcrumbJsonLd, itemListJsonLd, pageMetadata } from '@/site/lib/seo';

export const revalidate = 60;

export function generateStaticParams() {
  return DEVELOPERS.map((d) => ({ slug: d.slug }));
}

async function load(slug: string) {
  const developer = developerBySlug(slug);
  if (!developer) return null;
  const all = await fetchPropertyCards();
  const projects = all.filter((p) => developerForName(p.developerName)?.slug === developer.slug);
  return { developer, projects };
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const data = await load((await props.params).slug);
  if (!data) return { title: 'Page not found', robots: NOINDEX };
  const { developer, projects } = data;
  return pageMetadata({
    title: `${developer.name} Projects in Mumbai`,
    description: projects.length
      ? `${projects.length} ${developer.name} project${projects.length === 1 ? '' : 's'} in Mumbai: prices, land parcel, OC status, amenities and MahaRERA details from Parmar Properties.`
      : `${developer.name} projects in Mumbai. Ask Parmar Properties for prices, availability and site visits.`,
    path: developerPath(developer),
    noindex: projects.length === 0,
  });
}

export default async function DeveloperPage(props: { params: Promise<{ slug: string }> }) {
  const data = await load((await props.params).slug);
  if (!data) notFound();
  const { developer, projects } = data;
  const newLaunches = projects.filter((p) => p.isNewLaunch);
  const others = projects.filter((p) => !p.isNewLaunch);
  const enquiry = whatsappUrl(
    `Hello Parmar Properties,\n\nI am interested in ${developer.name} projects in Mumbai. Please share current availability, prices and site visit options.\n\nThank you.`
  );

  return (
    <>
      <JsonLd
        data={[
          ...(projects.length
            ? [itemListJsonLd(`${developer.name} projects`, projects.map((p) => ({ name: p.title, path: `/properties/${p.slug}` })))]
            : []),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Developers', path: '/developers' },
            { name: developer.name, path: developerPath(developer) },
          ]),
        ]}
      />
      <div className="bg-[#EDEEE9] min-h-screen pt-28 md:pt-32 pb-20 text-[#15181A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#5B605F] mb-6">
            <Link href="/" className="hover:text-[#C5282F]">Home</Link>
            <span aria-hidden="true">•</span>
            <Link href="/developers" className="hover:text-[#C5282F]">Developers</Link>
            <span aria-hidden="true">•</span>
            <span className="text-[#C5282F] font-bold">{developer.name}</span>
          </nav>

          <header className="flex flex-col md:flex-row md:items-center gap-6 pb-8 border-b border-[#CFD1CA]">
            <div className="w-48 shrink-0 bg-white border border-[#CFD1CA] p-4">
              <DeveloperLogo developer={developer} className="h-16" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C5282F]">{developer.tagline}</p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light">{developer.name} Projects</h1>
              <p className="text-sm text-[#5B605F] mt-3 max-w-3xl leading-relaxed">{developer.description}</p>
              <div className="flex flex-wrap gap-3 mt-4">
                <a
                  href={enquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#25D366] hover:bg-[#1EB257] text-white text-xs uppercase tracking-wider font-semibold"
                >
                  Enquire on WhatsApp
                </a>
                {developer.website ? (
                  <a
                    href={developer.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 border border-[#15181A] text-xs uppercase tracking-wider font-semibold hover:bg-[#15181A] hover:text-white"
                  >
                    Developer website
                  </a>
                ) : null}
              </div>
            </div>
          </header>

          {projects.length === 0 ? (
            <p className="mt-10 text-sm text-[#5B605F]">
              No {developer.name} project is listed online right now. Our advisors have current inventory and resale
              options: <a href={enquiry} target="_blank" rel="noopener noreferrer" className="text-[#C5282F] font-semibold underline">ask on WhatsApp</a>.
            </p>
          ) : null}

          {newLaunches.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#C5282F] mb-5">New launches</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {newLaunches.map((p, i) => (
                  <PropertyCard key={p.id} property={p} priority={i < 3} />
                ))}
              </div>
            </section>
          ) : null}

          {others.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#5B605F] mb-5">
                {newLaunches.length > 0 ? 'Other projects' : 'Projects'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {others.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
}
