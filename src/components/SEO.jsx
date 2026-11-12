import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, image = 'https://detailing-pink.vercel.app/images/unsplash/photo-1601362840469-51e4d8d58785-w1200.webp', url }) {
  const siteTitle = 'Detailer'
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle
  const canonical = `https://detailer.de${url || ''}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:locale" content="de_DE" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
