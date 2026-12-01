// Client testimonials. Quote text is VERBATIM from the clients: never edit it,
// only choose which one a page shows. Voice rules do not apply inside quotes.
export interface Testimonial {
  id: 'mcnamara' | 'huch' | 'fox' | 'ferris';
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: Record<Testimonial['id'], Testimonial> = {
  mcnamara: {
    id: 'mcnamara',
    quote:
      'What sets Bidview apart is their integrity. They won’t just take on any project for the sake of it; if they feel they can’t provide value or that the partnership doesn’t make sense, they will respectfully turn you down. This honesty is rare and refreshing in the industry.',
    name: 'Mike McNamara',
    role: 'Managing Partner',
    company: 'Willow Manor',
  },
  huch: {
    id: 'huch',
    quote:
      'I started using Bidview in 2019 so that when the pandemic hit, we were doing very, very well. I was able to cut back on everything else, and it paid back 1000 fold. I highly recommend Bidview Marketing.',
    name: 'Dr. Judy Huch',
    role: 'Owner and Senior Audiologist',
    company: 'Oro Valley Audiology',
  },
  fox: {
    id: 'fox',
    quote:
      'Bidview’s knowledge on SEO, AI and website development is unmatched. Focused approach on what will drive results for your business. I’ve worked with many vendors through the years, and Cam and Vince are as knowledgeable as they come in the field.',
    name: 'Logan Fox',
    role: 'Digital Marketing Manager',
    company: 'EnVista Forensics',
  },
  ferris: {
    id: 'ferris',
    quote:
      "We had an incredible experience working with Bidview Marketing. [...] Thanks to their efforts, we've seen an increase in new customers and significant improvements in our online presence. [...] I highly recommend Bidview to anyone looking for top-notch SEO and web development services!",
    name: 'Brandon Ferris',
    role: 'President & Co-founder',
    company: 'Starter Box Studios',
  },
};

/** Which testimonial a page shows, by site-map group. */
export function testimonialFor(group: string | undefined): Testimonial {
  if (group && ['healthcare', 'dental', 'healthcare-fields', 'audiology'].includes(group)) return TESTIMONIALS.huch;
  if (group === 'aec') return TESTIMONIALS.fox;
  if (group === 'insights-ai') return TESTIMONIALS.fox;
  return TESTIMONIALS.mcnamara;
}
