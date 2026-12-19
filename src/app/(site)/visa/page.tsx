import { BadgeCheck, FileText, Clock, MessageCircle, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { InquiryForm } from "@/components/site/inquiry-form";

const steps = [
  { icon: FileText, title: "Document Preparation", text: "We review and prepare your application with all required documents." },
  { icon: BadgeCheck, title: "Application Submission", text: "We submit your application and track it through every stage." },
  { icon: Clock, title: "Follow-up & Updates", text: "We keep you updated on your application status until it's approved." },
  { icon: MessageCircle, title: "Guidance & Support", text: "Our visa specialists answer your questions at every step." },
];

const countries = [
  "Saudi Arabia (Umrah & Visit)",
  "United Arab Emirates",
  "Thailand",
  "Malaysia",
  "Singapore",
  "Türkiye",
  "India",
  "Schengen Countries",
];

export default function VisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Visa Assistance"
        title="Hassle-free visa processing"
        description="Let our documentation experts handle your visa application — from paperwork to approval — with complete transparency."
        crumbs={[{ label: "Visa" }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border border-slate-200 bg-white p-6">
                <span className="absolute right-5 top-4 font-display text-4xl font-semibold text-slate-100">
                  {i + 1}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">
              Countries We Process
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-navy-900">
              Visa support for popular destinations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We process visas for a wide range of countries, guiding you through
              the exact requirements, fees and timelines for each.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {countries.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5">
              <p className="text-sm font-medium text-teal-800">
                Need a visa? Start your inquiry and our specialist will confirm the
                exact requirements and processing time for your destination.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <InquiryForm variant="visa" />
          </div>
        </div>
      </section>
    </>
  );
}
