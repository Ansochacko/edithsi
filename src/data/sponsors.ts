import type { AudienceSlug, Lang } from '../i18n';

/**
 * First-party sponsorship inventory.
 *
 * Leave `SPONSORS` empty until a placement is booked. Until then `SponsoredSlot`
 * shows the house ad and two open spots on the homepage and the profession hubs,
 * and nothing on the pay index and the Finland guides.
 * Logos must be static files on this origin (for example `/sponsors/name.svg`).
 * The content security policy allows images only from 'self'.
 */
export const SPONSOR_PLACEMENTS = [
  'featured-platform',
  'pay-index',
  'profession-hub',
  'finland-services',
] as const;

export type SponsorPlacement = (typeof SPONSOR_PLACEMENTS)[number];

export interface Sponsor {
  /** Stable id used as a key. Not shown to readers. */
  id: string;
  placement: SponsorPlacement;
  /** Profession-hub sponsors can target one hub. Omit to show on every hub. */
  audience?: AudienceSlug;
  /** Omit to show in all six languages. */
  langs?: readonly Lang[];
  name: string;
  /** Destination URL. External links are marked rel="sponsored". */
  url: string;
  description: Record<Lang, string>;
  /** First-party path such as `/sponsors/acme.svg`. Omit for a text-only slot. */
  logoSrc?: string;
  logoAlt?: string;
}

export const SPONSORS: readonly Sponsor[] = [];

export interface SponsorQuery {
  placement: SponsorPlacement;
  lang: Lang;
  audience?: AudienceSlug;
}

export function selectSponsors(
  sponsors: readonly Sponsor[],
  query: SponsorQuery,
): Sponsor[] {
  return sponsors.filter((sponsor) => {
    if (sponsor.placement !== query.placement) return false;
    if (sponsor.langs && !sponsor.langs.includes(query.lang)) return false;
    if (query.placement === 'profession-hub' && sponsor.audience && sponsor.audience !== query.audience) {
      return false;
    }
    if (sponsor.logoSrc && !isFirstPartyAsset(sponsor.logoSrc)) return false;
    if (!sponsor.name.trim() || !sponsor.url.trim()) return false;
    if (!sponsor.description[query.lang]?.trim()) return false;
    return true;
  });
}

export function isFirstPartyAsset(src: string): boolean {
  return src.startsWith('/') && !src.startsWith('//') && !src.includes('://');
}
