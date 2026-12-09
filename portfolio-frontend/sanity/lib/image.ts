import createImageUrlBuilder from "@sanity/image-url";
import { dataset, isSanityConfigured, projectId } from "../env";

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function urlFor(source: unknown) {
  if (!builder || !source) {
    return null;
  }
  return builder.image(source);
}
