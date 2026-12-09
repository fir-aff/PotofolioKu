import { defineField, defineType } from "sanity";

export const profileSettingType = defineType({
  name: "profileSetting",
  title: "Profile Setting",
  type: "document",
  fields: [
    defineField({
      name: "full_name",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "brand_name",
      title: "Brand Name",
      type: "string",
    }),
    defineField({
      name: "role_title",
      title: "Role Title (ID)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "role_title_en",
      title: "Role Title (EN)",
      type: "string",
    }),
    defineField({
      name: "hero_headline",
      title: "Hero Headline (ID)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hero_headline_en",
      title: "Hero Headline (EN)",
      type: "string",
    }),
    defineField({
      name: "hero_description",
      title: "Hero Description (ID)",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hero_description_en",
      title: "Hero Description (EN)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "is_open_to_work",
      title: "Open to Work",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "open_to_work_text",
      title: "Open to Work Text (ID)",
      type: "string",
    }),
    defineField({
      name: "open_to_work_text_en",
      title: "Open to Work Text (EN)",
      type: "string",
    }),
    defineField({
      name: "specializations",
      title: "Specializations",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "avatar",
      title: "Avatar",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "cv_file",
      title: "CV File (PDF)",
      type: "file",
      options: {
        accept: ".pdf,application/pdf",
      },
    }),
    defineField({
      name: "github_url",
      title: "GitHub URL",
      type: "url",
    }),
    defineField({
      name: "linkedin_url",
      title: "LinkedIn URL",
      type: "url",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "full_name",
      subtitle: "role_title",
      media: "avatar",
    },
  },
});
