import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

const INDEXABLE_ROUTES: Array<{
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
}> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/instagram-schrift', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/tiktok-schriftarten', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/whatsapp-schrift', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/fraktur-font', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/schreibschrift-generator', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/fett-schreiben-generator', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/kursiv-schrift-generator', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/tools', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/tools/ascii-art-generator', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/tools/glitch-text-generator', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/tools/graffiti-schrift-generator', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  {
    path: '/blog/text-online-kostenlos-stylen',
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  {
    path: '/blog/schriftart-online-kostenlos-aendern',
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  {
    path: '/blog/text-in-schriftart-umwandeln',
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  { path: '/ueber-uns', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/kontakt', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/impressum', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/datenschutz', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/agb', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/haftungsausschluss', priority: 0.3, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return INDEXABLE_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
