import type { ComponentProps } from "react";

import { PosterArt } from "@/shared/ui/poster-art";

type Props = ComponentProps<typeof PosterArt>;

/** The movie's poster image, or a gradient with the title when it has none. */
export function MoviePoster(props: Props) {
  return <PosterArt {...props} />;
}
