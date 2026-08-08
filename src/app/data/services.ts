export interface Service {
  index: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Related project slug for cross-linking from the Services page */
  relatedProjectSlug?: string;
}

export const SERVICES: Service[] = [
  {
    index: '01',
    slug: 'roofing',
    title: 'Roofing',
    summary: 'Tear-offs, re-roofs and standing-seam metal, built for New England weather.',
    description:
      'From full tear-offs to standing-seam metal, every roof is rebuilt from the decking up — new underlayment, flashing and ventilation done right the first time, not just shingles laid over old problems.',
    image: 'assets/project1/8.jpg',
    imageAlt: 'Aerial view of a finished multi-valley shingle roof with dormers',
    relatedProjectSlug: 'ridgeline-roof-replacement',
  },
  {
    index: '02',
    slug: 'decks-outdoor-living',
    title: 'Decks & Outdoor Living',
    summary: 'Composite decks, pergolas and screened porches built to be lived in.',
    description:
      'Composite and pressure-treated decks, pergolas and screened-in porches — engineered for the long haul and finished with the same attention to detail as the inside of your home.',
    image: 'assets/project4/17.jpg',
    imageAlt: 'Finished home exterior with a new screened porch and composite deck',
    relatedProjectSlug: 'deck-porch-roof-renewal',
  },
  {
    index: '03',
    slug: 'additions-remodeling',
    title: 'Additions & Remodeling',
    summary: 'Garage builds, dormers and additions framed tight to your existing home.',
    description:
      'Garages, dormers and full room additions, framed and finished to match the lines of your existing home — from foundation and framing through final trim.',
    image: 'assets/project3/3.jpg',
    imageAlt: 'Framed home addition under construction',
    relatedProjectSlug: 'garage-addition',
  },
  {
    index: '04',
    slug: 'new-construction',
    title: 'New Construction',
    summary: 'Ground-up builds, from foundation to final finish.',
    description:
      'Ground-up construction managed from foundation to final finish, with the same craftsmanship standard J&J brings to every restoration and remodel.',
    image: 'assets/project2/1.jpg',
    imageAlt: 'Two-story lakefront cottage under construction',
    relatedProjectSlug: 'lakefront-cottage-build',
  },
  {
    index: '05',
    slug: 'restoration-repair',
    title: 'Restoration & Repair',
    summary: 'Storm damage, structural repair and full property restoration.',
    description:
      'Storm damage, structural repair and full property restoration — built to bring a home back to (and beyond) its original condition, with clear communication from start to finish.',
    image: 'assets/project6/4.jpg',
    imageAlt: 'Home exterior with a newly installed standing-seam metal roof',
    relatedProjectSlug: 'standing-seam-metal-roof',
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
