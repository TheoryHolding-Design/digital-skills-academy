import { BRAND, COURSES, FAQS } from "@/lib/content";

/** Evita che caratteri `<` nei testi chiudano il tag script nel HTML (sicurezza + stabilità RSC). */
function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function OrganizationLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: BRAND.name,
    url: BRAND.url,
    description: BRAND.tagline,
    email: BRAND.email,
    telephone: BRAND.phone,
    legalName: BRAND.legalName,
    taxID: BRAND.vatId,
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.streetAddress,
      postalCode: BRAND.postalCode,
      addressLocality: BRAND.addressLocality,
      addressCountry: "IT",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }}
    />
  );
}

export function CoursesLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": COURSES.map((c) => ({
      "@type": "Course",
      name: c.title,
      description: c.description,
      provider: {
        "@type": "EducationalOrganization",
        name: BRAND.name,
        url: BRAND.url,
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Online",
      },
      offers: {
        "@type": "Offer",
        category: "ProfessionalEducation",
      },
      inLanguage: "it-IT",
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }}
    />
  );
}

export function FaqLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }}
    />
  );
}
