import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Lip Blushing in Delhi | Elora's PMU & Korean Esthetics",
  description: "Experience the finest Korean Lip Blushing in Delhi. Semi-permanent tinting for natural, beautiful lips. Book your consultation today at Elora's PMU.",
  keywords: "Lip Blushing in Delhi, PMU Delhi, Korean Lip Blushing, Semi-permanent makeup Delhi, Lip Tinting Delhi",
  openGraph: {
    title: "Premium Lip Blushing in Delhi | Elora's PMU",
    description: "Natural-looking, smudge-proof lips with our expert Korean techniques.",
    url: 'https://eloraspmu-delhi.vercel.app',
    siteName: "Elora's PMU",
    images: [
      {
        url: '/hero.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "name": "Elora's PMU & Korean Esthetics",
    "image": "https://eloraspmu.com/logo.png",
    "@id": "",
    "url": "https://eloraspmu.com",
    "telephone": "+919999999999",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "South Extension",
      "addressLocality": "New Delhi",
      "postalCode": "110049",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.5684,
      "longitude": 77.2197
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
      "opens": "10:00",
      "closes": "19:00"
    },
    "sameAs": [
      "https://www.instagram.com/eloraspmu",
      "https://www.facebook.com/eloraspmu"
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
