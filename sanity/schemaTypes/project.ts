import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title (ID)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title_en",
      title: "Title (EN)",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "reference", to: [{ type: "projectCategory" }] }],
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const hasNewCategories = Array.isArray(value) && value.length > 0;
          const hasLegacyCategory = Boolean(context.document?.category);
          if (hasNewCategories || hasLegacyCategory) {
            return true;
          }
          return "Pilih minimal 1 kategori.";
        }),
    }),
    defineField({
      name: "category",
      title: "Category (Legacy)",
      description:
        "Deprecated: Field ini digantikan oleh Categories (multi-category). Tetap dipertahankan untuk kompatibilitas proyek lama.",
      type: "reference",
      to: [{ type: "projectCategory" }],
      hidden: ({ document }) => !document?.category,
    }),
    defineField({
      name: "short_description",
      title: "Short Description (ID)",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "short_description_en",
      title: "Short Description (EN)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "content",
      title: "Content (ID)",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
        },
      ],
    }),
    defineField({
      name: "content_en",
      title: "Content (EN)",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
        },
      ],
    }),
    defineField({
      name: "image",
      title: "Thumbnail Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "github_url",
      title: "GitHub URL",
      type: "url",
    }),
    defineField({
      name: "live_url",
      title: "Live Demo URL",
      type: "url",
    }),
    defineField({
      name: "is_featured",
      title: "Featured Project",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "title",
      firstCategory: "categories.0.name",
      legacyCategory: "category.name",
      media: "image",
    },
    prepare({ title, firstCategory, legacyCategory, media }) {
      return {
        title,
        subtitle: firstCategory || legacyCategory || "Uncategorized",
        media,
      };
    },
  },
});
