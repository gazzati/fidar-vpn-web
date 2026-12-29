import { siteConfig } from "@/lib/site";

type StructuredDataType = "Organization" | "SoftwareApplication";

interface StructuredDataProps {
  type: StructuredDataType;
}

export default function StructuredData({ type }: StructuredDataProps) {
  const payload =
    type === "Organization"
      ? {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.domain,
          logo: `${siteConfig.domain}/logo.jpg`,
          sameAs: [siteConfig.telegramUrl],
          description: siteConfig.description,
          image: `${siteConfig.domain}/image.jpg`,
        }
      : {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: siteConfig.name,
          applicationCategory: "SecurityApplication",
          operatingSystem: "iOS, Android, macOS, Windows, Android TV",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "RUB",
          },
          url: siteConfig.domain,
          image: `${siteConfig.domain}/image.jpg`,
          description: siteConfig.description,
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.domain,
          },
          installUrl: siteConfig.telegramUrl,
        };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
