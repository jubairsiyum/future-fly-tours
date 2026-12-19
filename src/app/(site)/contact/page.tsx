import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { InquiryForm } from "@/components/site/inquiry-form";
import { BUSINESS } from "@/lib/data";

const channels = [
  { icon: MapPin, title: "Visit Us", lines: [BUSINESS.address] },
  { icon: Phone, title: "Call Us", lines: [BUSINESS.phone, BUSINESS.phoneAlt] },
  { icon: Mail, title: "Email Us", lines: [BUSINESS.email] },
  { icon: Clock, title: "Office Hours", lines: [BUSINESS.hours] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your trip"
        description="Have a question or ready to book? Reach out and our travel consultants will get back to you within one business day."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) => (
              <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-navy-900">{c.title}</h3>
                <div className="mt-1.5 space-y-0.5 text-sm text-slate-600">
                  {c.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="flex aspect-[4/3] items-center justify-center bg-navy-950">
                  <svg className="h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
                    <rect width="400" height="300" fill="#0f172a" />
                    <g stroke="#334155" strokeWidth="1.5">
                      <line x1="0" y1="60" x2="400" y2="60" />
                      <line x1="0" y1="120" x2="400" y2="120" />
                      <line x1="0" y1="180" x2="400" y2="180" />
                      <line x1="0" y1="240" x2="400" y2="240" />
                      <line x1="100" y1="0" x2="100" y2="300" />
                      <line x1="200" y1="0" x2="200" y2="300" />
                      <line x1="300" y1="0" x2="300" y2="300" />
                    </g>
                    <g fill="#0d9488">
                      <circle cx="200" cy="150" r="10" />
                      <circle cx="200" cy="150" r="20" fill="none" stroke="#0d9488" strokeWidth="3" />
                    </g>
                    <g fill="#f8fafc" fontSize="10" fontFamily="sans-serif">
                      <text x="108" y="55">Road 5</text>
                      <text x="8" y="115">Road 11</text>
                      <text x="208" y="55">Banani</text>
                      <text x="308" y="175">Gulshan</text>
                    </g>
                  </svg>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-3 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  {BUSINESS.address}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                    <MessageSquare className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-navy-900">Send us a message</h2>
                    <p className="text-sm text-slate-500">We usually reply within 24 hours.</p>
                  </div>
                </div>
                <InquiryForm variant="general" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
