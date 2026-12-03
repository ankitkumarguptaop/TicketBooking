import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Props = {
  children: ReactNode;
  href: ComponentProps<typeof Link>["href"];
  linkLabel: string;
};

/** An alert with one way out, e.g. "Your seat hold has ended. Pick your seats again". */
export function CheckoutMessage({ children, href, linkLabel }: Props) {
  return (
    <p role="alert" className="rounded-md bg-destructive/15 px-3 py-2 text-xs text-destructive">
      {children}{" "}
      <Link href={href} className="font-semibold underline underline-offset-4">
        {linkLabel}
      </Link>
    </p>
  );
}
