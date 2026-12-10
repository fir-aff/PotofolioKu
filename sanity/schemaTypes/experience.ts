import { defineField, defineType } from "sanity";

export const experienceSchema = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({
      name: "title_role",
      title: "Title / Role (ID)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title_role_en",
      title: "Title / Role (EN)",
      type: "string",
    }),
    defineField({
      name: "company_organization",
      title: "Company / Organization",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "start_date",
      title: "Start Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "end_date",
      title: "End Date (Leave blank if Present)",
      type: "date",
    }),
    defineField({
      name: "description",
      title: "Description (ID)",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description_en",
      title: "Description (EN)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "type",
      title: "Experience Type",
      type: "reference",
      to: [{ type: "experienceType" }],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "title_role",
      subtitle: "company_organization",
    },
  },
});
