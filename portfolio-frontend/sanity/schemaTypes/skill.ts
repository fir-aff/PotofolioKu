import { defineField, defineType } from "sanity";

export const skillSchema = defineType({
  name: "skill",
  title: "Skill",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Skill Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Hard Skill", value: "Hard Skill" },
          { title: "Soft Skill", value: "Soft Skill" },
          { title: "Tools", value: "Tools" },
        ],
        layout: "radio",
      },
      initialValue: "Hard Skill",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "icon_svg",
      title: "Icon SVG Markup",
      type: "text",
      rows: 4,
      description: "Paste raw <svg>...</svg> markup for the skill icon.",
    }),
    defineField({
      name: "icon_file",
      title: "Icon Image File (Optional)",
      type: "image",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category",
      media: "icon_file",
    },
  },
});
