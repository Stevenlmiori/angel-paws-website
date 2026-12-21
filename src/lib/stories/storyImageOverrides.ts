import { DEBBIE_IMG } from "@/lib/debbieImages";
import type { StoryDetail } from "@/lib/sanity/types";

const MCGOWN_STORY_SLUG = "klein-isd-superintendent-letter";
const MCGOWN_PHOTO_ALT =
  "Dr. Jenny McGown, Klein ISD Superintendent of Schools, with Angel Paws therapy dogs.";

function isMcGownPortrait(block: unknown): boolean {
  if (!block || typeof block !== "object") {
    return false;
  }
  const image = block as Record<string, unknown>;
  if (image._type !== "image") {
    return false;
  }
  const alt = typeof image.alt === "string" ? image.alt : "";
  return /jenny\s+mcgown/i.test(alt) && !/letter/i.test(alt);
}

/** Keep the public Klein ISD story photo in sync with Debbie’s approved portrait. */
export function applyStoryImageOverrides(story: StoryDetail): StoryDetail {
  if (story.slug !== MCGOWN_STORY_SLUG || !Array.isArray(story.body)) {
    return story;
  }

  return {
    ...story,
    body: story.body.map((block) => {
      if (!isMcGownPortrait(block) || !block || typeof block !== "object") {
        return block;
      }
      return {
        ...(block as Record<string, unknown>),
        url: DEBBIE_IMG.drMcGown,
        alt: MCGOWN_PHOTO_ALT,
        caption: MCGOWN_PHOTO_ALT,
        width: 600,
        height: 640,
      };
    }),
  };
}
