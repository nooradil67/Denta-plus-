import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title: string;
  description: string;
  url: string;
  schema?: Record<string, any>;
  faqs?: { question: string; answer: string }[];
}

export function SEOHead({ title, description, url, schema, faqs }: SEOHeadProps) {
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Denta Plus Oasis",
    "image": "https://example.com/clinic-image.jpg",
    "description": "Top-rated dental clinic in Islamabad offering premium services including braces, implants, root canals, and teeth whitening.",
    "@id": "https://example.com/#dentist",
    "url": url,
    "telephone": "+923158229738",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "West View Arcade",
      "addressLocality": "G13/3, Islamabad",
      "addressRegion": "Islamabad Capital Territory",
      "postalCode": "44000",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.6450, // Approximation for G-13 Islamabad
      "longitude": 72.9660
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "21:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "205"
    }
  };

  const faqSchema = faqs && faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      
      {/* Base Dentist / LocalBusiness Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schema || defaultSchema)}
      </script>

      {/* FAQ Schema if available */}
      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
    </Helmet>
  );
}
