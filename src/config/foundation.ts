/**
 * What the foundation is, as the public record states it.
 *
 * Every fact a page states about the organisation — its name, its tax status,
 * how to give to it, how to reach it — is read from here, and every fact here
 * carries the record it comes from. A page never types one of these itself.
 *
 * The street address in the IRS record is a person's care-of address, so the
 * site names the city and state and links the record, which carries the rest.
 */

export type Sourced = { label: string; value: string; source: string };

/** IRS Exempt Organizations data, as ProPublica's Nonprofit Explorer republishes it. */
export const IRS_RECORD = 'https://projects.propublica.org/nonprofits/organizations/883538992';
/** The IRS's own search, for a reader who would rather not take ProPublica's word either. */
export const IRS_SEARCH = 'https://apps.irs.gov/app/eos/';
/** The extract the facts below were read from. */
export const RECORD_AS_OF = '19 November 2026';

export const ENTITY = {
  name: 'Zoo Labs Foundation Inc.',
  short: 'Zoo Labs Foundation',
  ein: '88-3538992',
} as const;

export const FACTS: Sourced[] = [
  { label: 'Name in the IRS record', value: ENTITY.short, source: IRS_RECORD },
  { label: 'EIN', value: ENTITY.ein, source: IRS_RECORD },
  { label: 'Tax status', value: '501(c)(3) public charity', source: IRS_RECORD },
  { label: 'Ruling date', value: 'June 2025', source: IRS_RECORD },
  { label: 'Contributions', value: 'Deductible', source: IRS_RECORD },
  { label: 'Classification', value: 'D20 · Animal protection and welfare', source: IRS_RECORD },
  { label: 'Located', value: 'San Francisco, California', source: IRS_RECORD },
];

/**
 * Records a foundation of this kind publishes, and whether this one exists yet.
 * A record that does not exist is listed as not existing, never linked.
 */
export const RECORDS: { name: string; status: string; href?: string }[] = [
  {
    name: 'IRS determination (501(c)(3))',
    status: 'Public: ruling dated June 2025',
    href: IRS_RECORD,
  },
  {
    name: 'Form 990 annual return',
    status: `None in the public record as of the IRS extract of ${RECORD_AS_OF}`,
  },
  { name: 'Annual report', status: 'Not yet published' },
  { name: 'Audited financial statements', status: 'Not yet published' },
  { name: 'Board of directors roster', status: 'Not yet published' },
];

/**
 * How to give. Each channel goes to the foundation and to nothing else.
 * Source: the foundation's own donation pages, as published on zoo.ngo since
 * 31 August 2026 (commit 634e4ba in this repository).
 */
export const GIVING = {
  paypal: 'https://www.paypal.biz/zoongo',
  bitcoin: '3G3PrtfP5LxNe83T7GRFhLPSLURz4jBdYk',
  ethereum: '0xA59Ad3199E6fdd0046d259944d3d18ee379152CB',
} as const;

/**
 * The line every page that mentions money draws, in the same words wherever it
 * is drawn. A donation, a commercial service and a token are three different
 * things with three different counterparties, and only the first is a gift to
 * this charity.
 */
export const SEPARATION = [
  `A donation is a gift to ${ENTITY.name}, a 501(c)(3) public charity, and is tax-deductible to the extent the law allows.`,
  'Commercial AI services and digital tokens, including any associated with networks Zoo research describes, are offered by other organisations under their own terms. Buying or holding them is not a donation, is not tax-deductible, and is not a programme of this foundation.',
];

/**
 * Addressed by function, so a message reaches whoever holds the job today.
 * Source: hello@ as published on zoo.ngo (footer, donation pages); research@ as
 * printed on every paper in github.com/zoo-apps/papers.
 */
export const CONTACT: { purpose: string; address: string }[] = [
  { purpose: 'General enquiries and donation receipts', address: 'hello@zoo.ngo' },
  { purpose: 'Research, papers and models', address: 'research@zoo.ngo' },
];
