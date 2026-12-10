/**
 * Posts published on the WordPress blog (a separate site on a subdomain).
 *
 * Single source of truth for anything the main site needs to know about them:
 *   - scripts/generate-sitemap.js lists them in sitemap.xml
 *   - pages/Home.jsx emits BLOG_SCHEMA as JSON-LD
 *
 * Values (headline, dates, author, image, section) were read from each live
 * post. To add a post, append an entry here and re-run the build.
 */

export const SITE_URL = "https://www.marinebiodiversityconservation.com";
export const BLOG_URL = "https://blog.marinebiodiversityconservation.com";
export const BLOG_SITEMAP_URL = `${BLOG_URL}/sitemap_index.xml`;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const AUTHOR = {
  "@type": "Person",
  name: "S. David Raj",
  url: `${BLOG_URL}/author/marine_admin/`,
};

export const BLOG_POSTS = [
  {
    url: `${BLOG_URL}/marine-biodiversity-conservation-trust-tamil-nadu-guide/`,
    headline: "Marine Biodiversity Conservation Trust Tamil Nadu Guide",
    section: "Coastal Ecosystems",
    datePublished: "2026-09-22T06:54:20+00:00",
    dateModified: "2026-09-22T06:57:33+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/09/MBCT.png`,
  },
  {
    url: `${BLOG_URL}/marine-conservation-ngo-tamil-nadu-protecting-oceans/`,
    headline: "Marine Conservation NGO Tamil Nadu – Protecting Oceans",
    section: "Conservation Action",
    datePublished: "2026-09-22T07:19:13+00:00",
    dateModified: "2026-09-22T07:19:13+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/09/MBCT-1.png`,
  },
  {
    url: `${BLOG_URL}/ocean-conservation-tamil-nadu-ocean-awareness/`,
    headline: "Ocean Conservation Tamil Nadu – Ocean Awareness",
    section: "Ocean Threats",
    datePublished: "2026-09-23T05:43:04+00:00",
    dateModified: "2026-09-23T05:43:04+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/09/MBCT-2.png`,
  },
  {
    url: `${BLOG_URL}/coastal-conservation-tamil-nadu-conservation-efforts/`,
    headline: "Coastal Conservation Tamil Nadu – Conservation Efforts",
    section: "Coral Reefs",
    datePublished: "2026-09-23T11:32:09+00:00",
    dateModified: "2026-09-23T11:32:09+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/09/MBCT-3.png`,
  },
  {
    url: `${BLOG_URL}/marine-conservation-ngo-in-tamil-nadu-protect-our-oceans/`,
    headline: "Marine Conservation NGO in Tamil Nadu | Protect Our Oceans",
    section: "Marine Life",
    datePublished: "2026-10-23T05:42:56+00:00",
    dateModified: "2026-10-23T06:00:00+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-3.png`,
  },
  {
    url: `${BLOG_URL}/marine-pollution-control-in-tamil-nadu-protect-marine-life/`,
    headline: "Marine Pollution Control in Tamil Nadu | Protect Marine Life",
    section: "Marine Pollution",
    datePublished: "2026-10-23T06:24:56+00:00",
    dateModified: "2026-10-23T06:24:56+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-4.png`,
  },
  {
    url: `${BLOG_URL}/marine-conservation-in-chennai-tamil-nadu-protect-our-oceans/`,
    headline: "Marine Conservation in Chennai, Tamil Nadu | Protect Our Oceans",
    section: "Marine Conservation",
    datePublished: "2026-10-27T10:23:18+00:00",
    dateModified: "2026-10-27T10:23:18+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-5.png`,
  },
  {
    url: `${BLOG_URL}/how-to-save-ocean-life-in-tamil-nadu-protect-marine-life/`,
    headline: "How to Save Ocean Life in Tamil Nadu | Protect Marine Life",
    section: "Marine Life",
    datePublished: "2026-10-27T10:32:13+00:00",
    dateModified: "2026-10-27T10:32:13+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-6.png`,
  },
  {
    url: `${BLOG_URL}/how-to-help-marine-conservation-tamil-nadu/`,
    headline: "How to help marine conservation Tamil Nadu",
    section: "Research & Education",
    datePublished: "2026-10-27T10:42:36+00:00",
    dateModified: "2026-10-27T10:42:36+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-7.png`,
  },
  {
    url: `${BLOG_URL}/marine-research-in-tamil-nadu-discover-and-protect-marine-life/`,
    headline: "Marine Research in Tamil Nadu: Discover and Protect Marine Life",
    section: "Marine Life",
    datePublished: "2026-10-28T09:00:00+00:00",
    dateModified: "2026-10-28T09:00:00+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-8.png`,
  },
  {
    url: `${BLOG_URL}/marine-conservation-volunteers-in-tamil-nadu-make-a-difference/`,
    headline: "Marine Conservation Volunteers in Tamil Nadu: Make a Difference",
    section: "Marine Conservation",
    datePublished: "2026-10-28T09:11:09+00:00",
    dateModified: "2026-10-28T09:11:09+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-9.png`,
  },
  {
    url: `${BLOG_URL}/csr-marine-conservation-tamil-nadu-protect-our-oceans/`,
    headline: "CSR Marine Conservation Tamil Nadu: Protect Our Oceans",
    section: "CSR & Marine Conservation",
    datePublished: "2026-10-28T09:26:45+00:00",
    dateModified: "2026-10-28T09:26:45+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-10.png`,
  },
  {
    url: `${BLOG_URL}/marine-conservation-ngo-near-me-help-save-sea-life/`,
    headline: "Marine Conservation NGO Near Me: Help Save Sea Life",
    section: "Marine Conservation NGO",
    datePublished: "2026-10-29T11:28:56+00:00",
    dateModified: "2026-10-29T11:28:56+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/10/MBCT-11.png`,
  },
  {
    url: `${BLOG_URL}/marine-life-conservation-ngo-tamil-nadu-save-coastal-wildlife/`,
    headline: "Marine Life Conservation NGO Tamil Nadu: Save Coastal Wildlife",
    section: "Marine Wildlife Conservation",
    datePublished: "2026-11-02T05:45:13+00:00",
    dateModified: "2026-11-02T05:45:13+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-12.png`,
  },
  {
    url: `${BLOG_URL}/ngo-working-for-sea-animals-in-tamil-nadu-protect-marine-life/`,
    headline: "NGO Working for Sea Animals in Tamil Nadu: Protect Marine Life",
    section: "Sea Animal Protection",
    datePublished: "2026-11-02T05:52:56+00:00",
    dateModified: "2026-11-02T05:52:56+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-13.png`,
  },
  {
    url: `${BLOG_URL}/best-environmental-ngo-in-tamil-nadu-for-a-greener-future/`,
    headline: "Best Environmental NGO in Tamil Nadu for a Greener Future",
    section: "Environmental Conservation",
    datePublished: "2026-11-02T06:01:03+00:00",
    dateModified: "2026-11-02T06:01:03+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-14.png`,
  },
  {
    url: `${BLOG_URL}/ocean-conservation-organizations-in-tamil-nadu-protect-marine-life/`,
    headline: "Ocean Conservation Organizations in Tamil Nadu: Protect Marine Life",
    section: "Ocean Conservation Organizations",
    datePublished: "2026-11-03T05:02:07+00:00",
    dateModified: "2026-11-03T05:02:07+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-15.png`,
  },
  {
    url: `${BLOG_URL}/marine-conservation-projects-in-tamil-nadu-protecting-ocean-life/`,
    headline: "Marine Conservation Projects in Tamil Nadu: Protecting Ocean Life",
    section: "Marine Conservation Projects",
    datePublished: "2026-11-03T05:08:23+00:00",
    dateModified: "2026-11-03T05:08:23+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-16.png`,
  },
  {
    url: `${BLOG_URL}/charity-for-marine-conservation-in-tamil-nadu-support-ocean-protection/`,
    headline: "Charity for Marine Conservation in Tamil Nadu: Support Ocean Protection",
    section: "Marine Conservation Charity",
    datePublished: "2026-11-03T05:12:53+00:00",
    dateModified: "2026-11-03T05:12:53+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-17.png`,
  },
  {
    url: `${BLOG_URL}/donate-to-marine-conservation-in-tamil-nadu-save-ocean-life/`,
    headline: "Donate to Marine Conservation in Tamil Nadu: Save Ocean Life",
    section: "Marine Conservation Donations",
    datePublished: "2026-11-04T06:04:33+00:00",
    dateModified: "2026-11-04T06:04:33+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-18.png`,
  },
  {
    url: `${BLOG_URL}/ocean-conservation-awareness-in-tamil-nadu-protect-our-oceans/`,
    headline: "Ocean Conservation Awareness in Tamil Nadu: Protect Our Oceans",
    section: "Ocean Conservation Awareness",
    datePublished: "2026-11-04T06:18:44+00:00",
    dateModified: "2026-11-04T06:18:44+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/11/MBCT-19.png`,
  },
  {
    url: `${BLOG_URL}/coral-reef-conservation-tamil-nadu-protecting-coral-reefs/`,
    headline: "Coral Reef Conservation Tamil Nadu – Protecting Coral Reefs",
    section: "Coral Reefs",
    datePublished: "2026-12-10T04:59:19+00:00",
    dateModified: "2026-12-10T04:59:19+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/12/MBCT-14.png`,
  },
  {
    url: `${BLOG_URL}/endangered-marine-species-tamil-nadu-protecting-habitats/`,
    headline: "Endangered Marine Species Tamil Nadu – Protecting Habitats",
    section: "Endangered Species",
    datePublished: "2026-12-10T05:15:23+00:00",
    dateModified: "2026-12-10T05:15:23+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/12/MBCT-15.png`,
  },
  {
    url: `${BLOG_URL}/marine-conservation-chennai-coast-ocean-awareness/`,
    headline: "Marine Conservation Chennai Coast – Ocean Awareness",
    section: "Marine Conservation Chennai",
    datePublished: "2026-12-10T06:05:11+00:00",
    dateModified: "2026-12-10T06:26:58+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/12/MBCT-16.png`,
  },
  {
    url: `${BLOG_URL}/marine-biodiversity-chengalpattu-coast-nature-conservation/`,
    headline: "Marine Biodiversity Chengalpattu Coast – Nature Conservation",
    section: "Chengalpattu Coastal Conservation",
    datePublished: "2026-12-10T06:50:10+00:00",
    dateModified: "2026-12-10T06:50:10+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/12/MBCT-17.png`,
  },
  {
    url: `${BLOG_URL}/coastal-conservation-chengalpattu-marine-biodiversity/`,
    headline: "Coastal Conservation Chengalpattu – Marine Biodiversity",
    section: "Coastal Habitat Protection",
    datePublished: "2026-12-10T07:12:13+00:00",
    dateModified: "2026-12-10T07:12:13+00:00",
    image: `${BLOG_URL}/wp-content/uploads/2026/12/MBCT-18.png`,
  },
];

// Self-contained JSON-LD graph: a Blog entity plus one BlogPosting per post,
// published by the main-site Organization (@id matches index.html).
export const BLOG_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${BLOG_URL}/#blog`,
      url: `${BLOG_URL}/`,
      name: "Marine Biodiversity Conservation Blog",
      inLanguage: "en-US",
      publisher: {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "Marine Biodiversity Conservation Trust",
        url: SITE_URL,
      },
      blogPost: BLOG_POSTS.map((post) => ({ "@id": `${post.url}#blogposting` })),
    },
    ...BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${post.url}#blogposting`,
      url: post.url,
      mainEntityOfPage: { "@type": "WebPage", "@id": post.url },
      headline: post.headline,
      articleSection: post.section,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      image: post.image,
      inLanguage: "en-US",
      author: AUTHOR,
      publisher: { "@id": ORGANIZATION_ID },
      isPartOf: { "@id": `${BLOG_URL}/#blog` },
    })),
  ],
};
