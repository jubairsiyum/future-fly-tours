import { Plane, Wallet, RefreshCw, ShieldCheck, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { InquiryForm } from "@/components/site/inquiry-form";

const features = [
  { icon: Plane, title: "Global Coverage", text: "Domestic and international routes with major and budget airlines." },
  { icon: Wallet, title: "Best Fare Guarantee", text: "Competitive fares with no hidden booking fees or surprises." },
  { icon: RefreshCw, title: "Flexible Rebooking", text: "Easily change or reschedule your flights with our support." },
  { icon: ShieldCheck, title: "Secure Booking", text: "Your payment and personal details are always handled securely." },
];

export default function FlightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Flight Booking"
        title="Fly anywhere, for less"
        description="Book domestic and international flights at the best available fares with expert guidance and flexible options."
        crumbs={[{ label: "Flights" }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-navy-900">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">
              Request a Booking
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-navy-900">
              Tell us where you&apos;re headed
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your route and travel dates, and our team will find the best
              flight options and fares for you — usually within a few hours.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "One-way and round-trip bookings",
                "Group and family travel discounts",
                "Assistance with baggage and special needs",
                "Flight + hotel combos for extra savings",
              ].map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <InquiryForm variant="flight" />
          </div>
        </div>
      </section>
    </>
  );
}
