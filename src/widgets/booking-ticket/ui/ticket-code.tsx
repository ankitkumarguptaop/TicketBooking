import { QrCode } from "lucide-react";

type Props = {
  reference: string;
};

// TODO: draw the real QR (react-qr-code, loaded with next/dynamic) once the dependency is approved.
/** The entry code: QR plus the booking reference. */
export function TicketCode({ reference }: Props) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <QrCode aria-hidden strokeWidth={1.25} className="size-28" />
      <p className="text-xs font-bold">{reference}</p>
      <p className="text-[0.6875rem] text-background/60">Show this code at entry</p>
    </div>
  );
}
