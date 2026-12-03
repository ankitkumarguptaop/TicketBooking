import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { MouseEventHandler } from "react";

type Props = {
  href: string;
  /** Runs before navigation; call event.preventDefault() to navigate yourself. */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/** Mobile back arrow in a page header. */
export function BackLink({ href, onClick }: Props) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="Back"
      className="-ml-1 flex size-8 items-center justify-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
    >
      <ChevronLeft aria-hidden className="size-5.5" />
    </Link>
  );
}
