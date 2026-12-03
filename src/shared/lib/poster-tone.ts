/** Gradient used for a poster that has no image. Colours are --poster-* theme tokens. */
export type PosterTone = "violet" | "teal" | "orange" | "green" | "berry" | "slate";

const posterTones: PosterTone[] = ["violet", "teal", "orange", "green", "berry", "slate"];

/** Same id, same colour on every page. */
export function pickPosterTone(id: string): PosterTone {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return posterTones[hash % posterTones.length];
}

// Full class names so Tailwind can find them when scanning the source.
export const posterToneClassName: Record<PosterTone, string> = {
  violet: "from-poster-violet-from to-poster-violet-to",
  teal: "from-poster-teal-from to-poster-teal-to",
  orange: "from-poster-orange-from to-poster-orange-to",
  green: "from-poster-green-from to-poster-green-to",
  berry: "from-poster-berry-from to-poster-berry-to",
  slate: "from-poster-slate-from to-poster-slate-to",
};
