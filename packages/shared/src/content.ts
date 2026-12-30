import { z } from "zod";

export const localeIdSchema = z.enum(["ar", "pt-PT", "en", "fr", "es", "de"]);

export const conceptVariantSchema = z.object({
  text: z.string().trim().min(1),
  altText: z.string().trim().min(1)
});

export const localeReviewSchema = z.object({
  language: z.enum(["pending", "approved", "rejected"]),
  specialist: z.enum(["pending", "approved", "rejected"]),
  reviewedVersion: z.number().int().positive()
});

export const assetSchema = z.object({
  path: z.string().startsWith("/"),
  attribution: z.string().trim().min(1),
  licenseStatus: z.enum(["pending", "cleared", "rejected"]),
  licenseUrl: z.string().url().optional()
});

export const contentConceptSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  version: z.number().int().positive(),
  reviewStatus: z.enum(["draft", "needs-review", "approved"]),
  rightsStatus: z.enum(["pending", "cleared", "rejected"]),
  references: z.array(z.string().trim().min(1)).default([]),
  asset: assetSchema,
  variants: z.object({
    ar: conceptVariantSchema,
    "pt-PT": conceptVariantSchema,
    en: conceptVariantSchema,
    fr: conceptVariantSchema,
    es: conceptVariantSchema,
    de: conceptVariantSchema
  }),
  localeReviews: z.object({
    ar: localeReviewSchema,
    "pt-PT": localeReviewSchema,
    en: localeReviewSchema,
    fr: localeReviewSchema,
    es: localeReviewSchema,
    de: localeReviewSchema
  })
});

export type ContentConcept = z.infer<typeof contentConceptSchema>;

export function isPublishedConcept(concept: ContentConcept): boolean {
  if (concept.reviewStatus !== "approved" || concept.rightsStatus !== "cleared") {
    return false;
  }
  if (concept.asset.licenseStatus !== "cleared") {
    return false;
  }
  return (Object.values(concept.localeReviews) as Array<z.infer<typeof localeReviewSchema>>)
    .every((review) =>
      review.language === "approved" &&
      review.specialist === "approved" &&
      review.reviewedVersion === concept.version
    );
}
