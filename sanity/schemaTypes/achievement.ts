import { defineField, defineType } from "sanity";

export const achievementSchema = defineType({
  name: "achievement",
  title: "Achievement & Certification",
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
      name: "issuer",
      title: "Issuer (ID)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "issuer_en",
      title: "Issuer (EN)",
      type: "string",
    }),
    defineField({
      name: "date_received",
      title: "Date Received",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "certificate_file",
      title: "Certificate File (Image or PDF)",
      type: "file",
    }),
    defineField({
      name: "credential_url",
      title: "Credential URL",
      type: "url",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "issuer",
    },
  },
});
