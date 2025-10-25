
import Head from 'next/head';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

export default function SEO({
  title = 'Parallel Projects - Design-Focused Construction | New Zealand',
  description = 'Design-focused, delivery-led construction for architects and ambitious clients. Clarity up-front. Alignment throughout. Delivery without drama.',
  keywords = 'construction, architecture, design, building, New Zealand, precision construction, design integration, architects, residential construction, commercial construction',
  image = 'https://static.readdy.ai/image/61b1157097557c314cd7fb993fe63ff1/25bdb893e37a11235fa1d95f6895df02.jfif',
  url = 'https://parallelprojects.co.nz'
}: SEOProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Parallel Projects" />
      <link rel="canonical" href={url} />
      
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Parallel Projects",
            "description": description,
            "url": url,
            "logo": "https://static.readdy.ai/image/61b1157097557c314cd7fb993fe63ff1/45e2ac33b6f57ae46b752b8a28272d99.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+64-212-743-430",
              "contactType": "customer service",
              "email": "tom@parallelprojects.co.nz"
            },
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "NZ"
            },
            "sameAs": []
          })
        }}
      />
    </Head>
  );
}
