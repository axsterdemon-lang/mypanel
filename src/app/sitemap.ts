import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return [
    { url: `${base}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${base}/products`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/optimize`, lastModified: new Date(), priority: 0.6 },
    { url: `${base}/explore`, lastModified: new Date(), priority: 0.6 },
    { url: `${base}/refund-policy`, priority: 0.4 },
    { url: `${base}/privacy-policy`, priority: 0.4 },
    { url: `${base}/terms-and-conditions`, priority: 0.4 },
  ];
}
