export interface Review {
  quote: string;
  author: string;
  source: 'Google' | 'Yelp' | 'Facebook' | 'HomeAdvisor';
  rating: number;
}

export const REVIEWS: Review[] = [
  {
    quote: 'Crew on time, work well done and all cleaned up. Getting compliments from our neighbors!',
    author: 'Robert B.',
    source: 'HomeAdvisor',
    rating: 5,
  },
  {
    quote: 'Great experience from initial contact through completion.',
    author: 'Brian S.',
    source: 'HomeAdvisor',
    rating: 5,
  },
  {
    quote:
      "J&J showed up on time, explained the work clearly, and got it done fast — even on a weekend. I was very impressed with their communication.",
    author: 'Stephen T.',
    source: 'HomeAdvisor',
    rating: 5,
  },
  {
    quote:
      'We hired J&J to repair damaged shake siding while living out of state. Jeremy was responsive, sent photos of the work, and was fair with the costs.',
    author: 'Steve C.',
    source: 'HomeAdvisor',
    rating: 5,
  },
  {
    quote: 'Hard working team, excellent high-quality work!',
    author: 'Walter H.',
    source: 'HomeAdvisor',
    rating: 5,
  },
  {
    quote: 'They did a great job and I would highly recommend them.',
    author: 'Tom W.',
    source: 'HomeAdvisor',
    rating: 5,
  },
  {
    quote: 'Great experience all around. Very high quality. Excellent value.. completely happy.',
    author: 'Mike H.',
    source: 'HomeAdvisor',
    rating: 5,
  },
  {
    quote:
      'Very positive experience! Jeremy, Jen and Kevin were professional, courteous and very skilled. Gutter installation was excellent. Would highly recommend!!',
    author: 'Jim S.',
    source: 'HomeAdvisor',
    rating: 5,
  },
];
