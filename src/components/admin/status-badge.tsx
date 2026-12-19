import { Badge } from "@/components/ui/badge";
import type { BookingStatus, PaymentStatus, LeadStatus } from "@/lib/types";

const bookingTone: Record<BookingStatus, "amber" | "sky" | "green" | "rose"> = {
  Pending: "amber",
  Confirmed: "sky",
  Completed: "green",
  Cancelled: "rose",
};

const paymentTone: Record<PaymentStatus, "green" | "amber" | "rose"> = {
  Paid: "green",
  Partial: "amber",
  Unpaid: "rose",
};

const leadTone: Record<LeadStatus, "sky" | "indigo" | "amber" | "green" | "slate"> = {
  New: "sky",
  Contacted: "indigo",
  "Follow-up": "amber",
  Converted: "green",
  Lost: "slate",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge tone={bookingTone[status]} dot>
      {status}
    </Badge>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <Badge tone={paymentTone[status]}>{status}</Badge>;
}

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return (
    <Badge tone={leadTone[status]} dot>
      {status}
    </Badge>
  );
}
