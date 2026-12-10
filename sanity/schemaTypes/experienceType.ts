import { defineField, defineType } from "sanity";

export const experienceTypeSchema = defineType({
  name: "experienceType",
  title: "Experience Type",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "color",
      title: "Badge Color",
      type: "string",
      options: {
        list: [
          { title: "Emerald", value: "emerald" },
          { title: "Purple", value: "purple" },
          { title: "Blue", value: "blue" },
          { title: "Amber", value: "amber" },
          { title: "Rose", value: "rose" },
          { title: "Indigo", value: "indigo" },
          { title: "Zinc", value: "zinc" },
        ],
      },
      initialValue: "blue",
    }),
  ],
});
