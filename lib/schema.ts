import {
  SITE_NAME,
  SITE_URL,
  APP_STORE_URL,
  PLAY_STORE_URL,
  FEATURES,
} from "./constants";

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Couple Todo",
    description:
      "The to-do list built for two. Assign tasks, share grocery lists, plan dates, and tackle chores together.",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "iOS, Android",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    downloadUrl: APP_STORE_URL,
    installUrl: PLAY_STORE_URL,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "500",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-orange.png`,
    sameAs: [],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function articleSchema({
  title,
  description,
  url,
  imageUrl,
  datePublished,
  dateModified,
  authorName = "Couple Todo Team",
}: {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}${url}`,
    image: imageUrl || `${SITE_URL}/images/og/default.png`,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo-orange.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${url}`,
    },
  };
}

export function faqSchema(
  items: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** CollectionPage schema for the blog index. */
export function collectionPageSchema(
  posts: Array<{ title: string; slug: string; description: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Couple Todo Blog",
    description:
      "Practical advice on shared household management, chore division, couple communication, and the best apps for couples.",
    url: `${SITE_URL}/blog`,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    hasPart: posts.map((p) => ({
      "@type": "Article",
      headline: p.title,
      description: p.description,
      url: `${SITE_URL}/blog/${p.slug}`,
    })),
  };
}

/** ItemList schema for feature hub / comparison lists. */
export function itemListSchema(
  name: string,
  items: Array<{ name: string; url: string; position: number }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      url: `${SITE_URL}${item.url}`,
    })),
  };
}

/** HowTo schema for the "How it works" section and setup steps. */
export function howToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to get started with Couple Todo",
    description:
      "Set up Couple Todo in 30 seconds. Download, create an account, and invite your partner.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Download the app",
        text: "Download Couple Todo for free from the App Store or Google Play.",
        url: `${SITE_URL}/download`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Create your account",
        text: "Sign up with email, Apple, or Google. Takes 30 seconds.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Invite your partner",
        text: "Share your invite code. Your partner joins in one tap. You're paired and ready to go.",
      },
    ],
  };
}

/** VideoObject schema for optional video embeds. */
export function videoSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  contentUrl,
  duration,
}: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl: string;
  duration?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl,
    uploadDate,
    contentUrl,
    duration: duration ?? "PT2M",
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-orange.png` },
    },
  };
}

/** SameAs social profiles for Organization schema. */
export function organizationSchemaFull() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-orange.png`,
    description:
      "Couple Todo is the shared to-do list built exclusively for couples. Manage tasks, groceries, chores, and dates together.",
    foundingDate: "2025",
    sameAs: [
      // Add social profiles as they become available
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@coupletodo.app",
      contactType: "customer support",
    },
  };
}

/**
 * Feature page schema — combines SoftwareApplication focus
 * with a specific feature as the mainEntity's featureList.
 */
export function featurePageSchema(feature: {
  title: string;
  slug: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${feature.title} — Couple Todo`,
    description: feature.description,
    url: `${SITE_URL}/features/${feature.slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: {
      "@type": "SoftwareApplication",
      name: "Couple Todo",
      featureList: feature.title,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "iOS, Android",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  };
}

/** Use case page schema. */
export function useCasePageSchema(useCase: {
  title: string;
  slug: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${useCase.title} — Couple Todo`,
    description: useCase.description,
    url: `${SITE_URL}/use-cases/${useCase.slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    audience: {
      "@type": "Audience",
      audienceType: useCase.title,
    },
  };
}
