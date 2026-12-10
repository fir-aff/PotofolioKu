import type { SchemaTypeDefinition } from "sanity";
import { profileSettingType } from "./profileSetting";
import { projectCategoryType } from "./projectCategory";
import { projectType } from "./project";
import { experienceTypeSchema } from "./experienceType";
import { experienceSchema } from "./experience";
import { skillSchema } from "./skill";
import { achievementSchema } from "./achievement";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    profileSettingType,
    projectCategoryType,
    projectType,
    experienceTypeSchema,
    experienceSchema,
    skillSchema,
    achievementSchema,
  ],
};
