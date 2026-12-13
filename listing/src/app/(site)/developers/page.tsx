import Link from 'next/link';

import { JsonLd } from '@/site/components/seo/JsonLd';
import { DeveloperLogo } from '@/site/components/home/HomeSpotlights';
import { DEVELOPERS, developerForName, developerPath } from '@/site/data/developers';
import { fetchPropertyCards } from '@/site/lib/supabase/properties';
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from '@/site/lib/seo';

export const revalidate = 60;

export const metadata = pageMetadata({
  title: 'Top Real Estate Developers in Mumbai',
  description:
    'Projects by Godrej, Lodha, Rustomjee, Kalpataru, Piramal, Birla Estates, Mahindra, Prestige, Runwal and other leading Mumbai developers, with verified MahaRERA details from Parmar Properties.',
  path: '/developers',
});

export default async function DevelopersPage() {
  const properties = await fetchPropertyCards();
  const counts = new Map<string, number>();
  for (const p of properties) {
    const d = developerForName(p.developerName);
    if (d) counts.set(d.slug, (counts.get(d.slug) ?? 0) + 1);
  }
  const list = [...DEVELOPERS].sort(
    (a, b) => (counts.get(b.slug) ?? 0) - (counts.get(a.slug) ?? 0) || Number(b.top) - Number(a.top)
  );

  return (
    <>
      <JsonLd
        data={[
          itemListJsonLd('Real estate developers', list.map((d) => ({ name: d.name, path: developerPath(d) }))),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Developers', path: '/developers' },
          ]),
        ]}
      />
      <div className="bg-[#EDEEE9] min-h-screen pt-28 md:pt-32 pb-20 text-[#15181A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#5B605F] mb-6">
            <Link href="/" className="hover:text-[#C5282F]">Home</Link>
            <span aria-hidden="true">•</span>
            <span className="text-[#C5282F] font-bold">Developers</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light">Top Developers in Mumbai</h1>
          <p className="text-sm text-[#5B605F] mt-3 max-w-3xl leading-relaxed">
            Parmar Properties has worked with Mumbai’s leading developers since 1981. Choose a developer to see their
            projects listed with us, with MahaRERA numbers, land parcel, OC status and amenities.
          </p>

          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((d) => {
              const n = counts.get(d.slug) ?? 0;
              const inner = (
                <>
                  <DeveloperLogo developer={d} className="h-14" />
                  <div>
                    <h2 className="text-lg font-bold group-hover:text-[#C5282F]">{d.name}</h2>
                    <p className="text-[11px] uppercase tracking-wider text-[#5B605F]">{d.tagline}</p>
                    <p className="text-sm text-[#5B605F] mt-2 line-clamp-3">{d.description}</p>
                  </div>
                  <span className="mt-auto text-xs uppercase tracking-wider font-bold">
                    {n > 0 ? `${n} project${n === 1 ? '' : 's'} listed →` : 'Projects on request'}
                  </span>
                </>
              );
              const card = 'group h-full flex flex-col gap-4 bg-white border border-[#CFD1CA] p-6 transition-all';
              return (
                <li key={d.slug}>
                  {/* Only developers with a published project link to their (indexable) page. */}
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
        </div>
      </div>
    </>
  );
}
