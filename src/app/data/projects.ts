export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  /** URL-safe identifier, used for routing */
  slug: string;
  /** Display title — tasteful placeholder until the client supplies real project names */
  title: string;
  /** Primary service category, also used for Services page cross-linking */
  category: string;
  /** Short summary shown on project cards and the detail page intro */
  summary: string;
  /** Cover image shown on cards, the homepage and Our Work index */
  coverImage: string;
  coverAlt: string;
  /** Whether this project should be eligible for homepage featuring */
  featured: boolean;
  images: ProjectImage[];
}

/** Builds a folder's numbered image set (1.jpg..count.jpg) with descriptive alt text. */
function buildImages(folder: string, count: number, altBase: string): ProjectImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `assets/${folder}/${i + 1}.jpg`,
    alt: `${altBase} — photo ${i + 1} of ${count}`,
  }));
}

export const PROJECTS: Project[] = [
  {
    slug: 'ridgeline-roof-replacement',
    title: 'Full Roof Replacement',
    category: 'Roofing',
    summary:
      'A complete tear-off and re-roof, rebuilt with new decking, underlayment and architectural shingles for a clean, tight finish across every valley and dormer.',
    coverImage: 'assets/project1/8.jpg',
    coverAlt: 'Aerial view of a finished multi-valley shingle roof with dormers, surrounded by trees',
    featured: true,
    images: buildImages('project1', 14, 'Full roof tear-off and replacement'),
  },
  {
    slug: 'lakefront-cottage-build',
    title: 'Lakefront Cottage Build',
    category: 'New Construction',
    summary:
      'Ground-up construction on the water — from foundation and framing to finished siding, deck and retaining walls — built to take in the lake views.',
    coverImage: 'assets/project2/1.jpg',
    coverAlt: 'Red-sided two-story lakefront cottage under construction with black metal railings and a covered porch',
    featured: true,
    images: buildImages('project2', 8, 'Lakefront cottage new construction'),
  },
  {
    slug: 'custom-deck-builds',
    title: 'Custom Deck Builds',
    category: 'Outdoor Living',
    summary:
      'A showcase of recent deck builds — framed from the ground up, finished with wood and PVC railing systems, and stained to hold up against New England seasons.',
    coverImage: 'assets/project7/9.jpg',
    coverAlt: 'Finished deck with white and black modern railing',
    featured: true,
    images: [
      { src: 'assets/project7/1.jpg', alt: 'New deck framing on a lake-view home, ready for decking boards' },
      { src: 'assets/project7/2.jpg', alt: 'Crew framing a large new deck addition' },
      { src: 'assets/project7/5.jpg', alt: 'Finished deck with natural wood railings overlooking the yard' },
      { src: 'assets/project7/6.jpg', alt: 'Finished deck with staircases down to the yard on both ends' },
      { src: 'assets/project7/7.jpg', alt: 'New exterior stairs built off an elevated deck' },
      { src: 'assets/project7/8.jpg', alt: 'Finished deck with white PVC railing and a black privacy lattice panel' },
      { src: 'assets/project7/9.jpg', alt: 'Finished deck with modern white and black railing' },
      { src: 'assets/project8/1000001613.jpg', alt: 'Close-up of freshly stained deck boards' },
      { src: 'assets/project8/1000001614.jpg', alt: 'Freshly stained covered front porch' },
      { src: 'assets/project8/1000001615.jpg', alt: 'Crew staining the front porch steps' },
    ],
  },
  {
    slug: 'garage-addition',
    title: 'Garage & Addition Build',
    category: 'Additions',
    summary:
      'A fully framed addition built tight against the existing home, from sheathing and house wrap through final roofing and trim.',
    coverImage: 'assets/project3/1.jpg',
    coverAlt: 'Framed addition under construction beside an existing home',
    featured: true,
    images: buildImages('project3', 5, 'Garage and home addition construction'),
  },
  {
    slug: 'deck-porch-roof-renewal',
    title: 'Deck, Screened Porch & Roof Renewal',
    category: 'Outdoor Living',
    summary:
      'A full exterior transformation — a new composite deck and pergola, a screened-in porch conversion, and a complete roof renewal, finished top to bottom.',
    coverImage: 'assets/project4/17.jpg',
    coverAlt: 'Finished home exterior with a new screened porch, black railings and composite deck under blue sky',
    featured: true,
    images: buildImages('project4', 17, 'Deck, screened porch and roof renewal'),
  },
  {
    slug: 'elevated-screened-porch',
    title: 'Elevated Screened Porch',
    category: 'Outdoor Living',
    summary:
      'An elevated screened-in porch addition, framed on posts and finished with a gabled roof to extend the home’s living space outdoors.',
    coverImage: 'assets/project5/1.jpg',
    coverAlt: 'Finished elevated screened porch with a gabled roof and staircase, blue sky above',
    featured: true,
    images: buildImages('project5', 6, 'Elevated screened porch addition'),
  },
  {
    slug: 'standing-seam-metal-roof',
    title: 'Standing Seam Metal Roof',
    category: 'Roofing',
    summary:
      'A full standing-seam metal roof replacement, built for long-term durability and a clean, low-profile architectural line.',
    coverImage: 'assets/project6/4.jpg',
    coverAlt: 'Home exterior with a newly installed silver standing-seam metal roof',
    featured: false,
    images: buildImages('project6', 4, 'Standing seam metal roof replacement'),
  },
  {
    slug: 'walkout-basement-remodel',
    title: 'Walkout Basement Remodel',
    category: 'Basement Remodel',
    summary:
      'A full lower-level renovation — new wide-plank flooring, a rebuilt fireplace surround and staircase, plus an attached covered outdoor structure finished with lattice skirting.',
    coverImage: 'assets/project7/4.jpg',
    coverAlt: 'Finished basement living area with wide-plank flooring and a floor-to-ceiling fireplace',
    featured: false,
    images: [
      { src: 'assets/project7/3.jpg', alt: 'New wide-plank flooring meeting the fireplace hearth' },
      { src: 'assets/project7/4.jpg', alt: 'Finished basement living area with wide-plank flooring and a floor-to-ceiling fireplace' },
      { src: 'assets/project7/12.jpg', alt: 'New interior staircase with painted risers and wood treads' },
      { src: 'assets/project7/11.jpg', alt: 'Framing for a covered outdoor structure off the walkout level' },
      { src: 'assets/project7/10.jpg', alt: 'Lattice skirting panel being installed beneath the outdoor structure' },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}
