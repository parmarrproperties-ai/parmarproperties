import React from 'react';
import { BadgeCheck } from 'lucide-react';

/**
 * "OC Received" mark: the project (or the tower on offer) has its
 * Occupation Certificate, so it is legally ready for possession.
 */
export function OcBadge({ details, size = 'sm' }: { details?: string; size?: 'sm' | 'lg' }) {
  const big = size === 'lg';
  return (
    <span
      title={details ? `Occupation Certificate received: ${details}` : 'Occupation Certificate received'}
      className={`inline-flex items-center gap-1.5 bg-[#1F6F43] text-white font-bold uppercase tracking-[0.14em] shadow-sm ${
        big ? 'px-3 py-1.5 text-[11px]' : 'px-2 py-1 text-[10px]'
      }`}
    >
      <BadgeCheck className={big ? 'w-4 h-4' : 'w-3.5 h-3.5'} aria-hidden="true" />
      <span>OC Received</span>
      {big && details ? <span className="font-medium normal-case tracking-normal opacity-90">· {details}</span> : null}
    </span>
  );
}

const TYPE_LABEL = { resale: 'Resale', rental: 'For Rent' } as const;

/** Small label for listing type / new launch shown on cards. */
export function ListingTypeBadge({
  listingType,
  isNewLaunch,
}: {
  listingType?: 'new' | 'resale' | 'rental';
  isNewLaunch?: boolean;
}) {
  if (listingType === 'resale' || listingType === 'rental') {
    return (
      <span className="inline-flex items-center px-2 py-1 bg-[#15181A] text-white text-[10px] font-bold uppercase tracking-[0.14em] shadow-sm">
        {TYPE_LABEL[listingType]}
      </span>
    );
  }
  if (isNewLaunch) {
    return (
      <span className="inline-flex items-center px-2 py-1 bg-[#C5282F] text-white text-[10px] font-bold uppercase tracking-[0.14em] shadow-sm">
        New Launch
      </span>
    );
  }
  return null;
}
