"use client";

import Link from "next/link";

import { Button } from "@/shared/ui/button";

type Props = {
  canDownload: boolean;
};

export function TicketActions({ canDownload }: Props) {
  return (
    <div className="grid w-full max-w-2xl grid-cols-2 gap-3 print:hidden md:flex md:justify-center">
      {/* The browser's print dialog has "Save as PDF", so printing doubles as download. */}
      {canDownload && (
        <Button size="lg" onClick={() => window.print()}>
          <span className="md:hidden">Download</span>
          <span className="max-md:hidden">Download ticket</span>
        </Button>
      )}
      <Button asChild size="lg" variant="outline" className={canDownload ? undefined : "col-span-2"}>
        <Link href="/bookings">
          <span className="md:hidden">My bookings</span>
          <span className="max-md:hidden">View my bookings</span>
        </Link>
      </Button>
    </div>
  );
}
