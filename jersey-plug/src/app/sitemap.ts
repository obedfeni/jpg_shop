import type { MetadataRoute } from 'next';

const siteUrl = 'https://retrogh.shop';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: 'daily',
      priority: 1,
    },
  ];
}
