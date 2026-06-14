import type { Metadata } from 'next'

export const SITE_URL = 'https://schriftenpro.de'
export const SITE_NAME = 'SchriftenPro'
export const OG_IMAGE_URL = `${SITE_URL}/images/growth-visual.svg`

export function clampMetaDescription(text: string, max = 155): string {
  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (cleaned.length <= max) return cleaned
  const cut = cleaned.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`
}

export function clampTitle(text: string, max = 58): string {
  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (cleaned.length <= max) return cleaned
  const cut = cleaned.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 30 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`
}

type PageSeoInput = {
  title: string
  description: string
  path: string
  keywords?: string[]
  noIndex?: boolean
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex,
}: PageSeoInput): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`
  const url = canonicalPath === '/' ? SITE_URL : `${SITE_URL}${canonicalPath}`
  const metaTitle = clampTitle(title)
  const metaDescription = clampMetaDescription(description)

  return {
    title: metaTitle,
    description: metaDescription,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: canonicalPath },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url,
      siteName: SITE_NAME,
      locale: 'de_DE',
      type: 'website',
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} Schriftgenerator`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [OG_IMAGE_URL],
    },
  }
}
