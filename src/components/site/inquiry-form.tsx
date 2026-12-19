"use client";

import { useState } from "react";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { useToast } from "@/components/ui/toast";
import { generateRef } from "@/lib/utils";
import { destinations } from "@/lib/data";

export type InquiryVariant = "tour" | "flight" | "visa" | "hotel" | "general";

const titles: Record<InquiryVariant, string> = {
  tour: "Tour Package Inquiry",
  flight: "Flight Booking Request",
  visa: "Visa Assistance Inquiry",
  hotel: "Hotel Reservation Inquiry",
  general: "Travel Inquiry",
};

const refPrefix: Record<InquiryVariant, string> = {
  tour: "TRQ",
  flight: "FLQ",
  visa: "VSQ",
  hotel: "HTQ",
  general: "INQ",
};

interface FormState {
  name: string;
  email: string;
  phone: string;
  destination: string;
  date: string;
  returnDate: string;
  travelers: string;
  nationality: string;
  budget: string;
  message: string;
}

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  date: "",
  returnDate: "",
  travelers: "2",
  nationality: "Bangladeshi",
  budget: "",
  message: "",
};

export function InquiryForm({ variant }: { variant: InquiryVariant }) {
  const { toast } = useToast();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.email.trim()) e.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Please enter your phone number.";
    else if (!/^[+0-9 ()-]{6,}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    if (variant !== "general" && !form.destination) e.destination = "Please choose a destination.";
    if ((variant === "flight" || variant === "tour" || variant === "hotel") && !form.date)
      e.date = "Please select a travel date.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) {
      toast({ title: "Please review the form", description: "Some required fields need your attention.", variant: "warning" });
      return;
    }
    setSubmitting(true);
    const ref = generateRef(refPrefix[variant]);
    setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(ref);
      toast({
        title: "Inquiry submitted successfully",
        description: `Reference ${ref} — our team will contact you shortly.`,
      });
    }, 900);
  };

  if (submittedRef) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-12 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">
          Thank you, {form.name.split(" ")[0]}!
        </h3>
        <p className="mt-2 max-w-md text-sm text-slate-600">
          Your inquiry has been received. A travel consultant will reach out to you
          within 24 hours to discuss your plans.
        </p>
        <div className="mt-5 rounded-lg border border-emerald-200 bg-white px-5 py-3">
          <p className="text-xs uppercase tracking-wide text-slate-500">Your reference</p>
          <p className="text-lg font-bold text-emerald-700">{submittedRef}</p>
        </div>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setForm(initial);
            setSubmittedRef(null);
          }}
        >
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <Input
            placeholder="e.g. Rashed Karim"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <Input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone Number" required error={errors.phone}>
          <Input
            placeholder="+880 1XXX-XXXXXX"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </Field>
        <Field label="Number of Travelers">
          <Select value={form.travelers} onChange={(e) => set("travelers", e.target.value)}>
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      {variant !== "general" ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label={variant === "visa" ? "Destination Country" : "Destination"}
            required
            error={errors.destination}
          >
            <Select
              value={form.destination}
              onChange={(e) => set("destination", e.target.value)}
            >
              <option value="">Select a destination</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}, {d.country}
                </option>
              ))}
            </Select>
          </Field>
          {(variant === "flight" || variant === "tour" || variant === "hotel") && (
            <Field label="Travel Date" required error={errors.date}>
              <Input
                type="date"
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </Field>
          )}
          {variant === "visa" && (
            <Field label="Nationality">
              <Select value={form.nationality} onChange={(e) => set("nationality", e.target.value)}>
                {["Bangladeshi", "Indian", "Pakistani", "Nepali", "Other"].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Select>
            </Field>
          )}
        </div>
      ) : null}

      {variant === "flight" ? (
        <Field label="Return Date" hint="Leave empty for one-way travel.">
          <Input
            type="date"
            value={form.returnDate}
            onChange={(e) => set("returnDate", e.target.value)}
          />
        </Field>
      ) : null}

      {variant === "tour" || variant === "hotel" ? (
        <Field label="Estimated Budget" hint="Optional — helps us suggest the best options.">
          <Select value={form.budget} onChange={(e) => set("budget", e.target.value)}>
            <option value="">Select a range</option>
            <option value="Under ৳20,000">Under ৳20,000</option>
            <option value="৳20,000 – ৳50,000">৳20,000 – ৳50,000</option>
            <option value="৳50,000 – ৳1,00,000">৳50,000 – ৳1,00,000</option>
            <option value="৳1,00,000+">৳1,00,000+</option>
          </Select>
        </Field>
      ) : null}

      <Field label="Special Requirements" hint="Dietary needs, hotel preferences, occasions, etc.">
        <Textarea
          placeholder="Tell us anything that will help us plan your trip better…"
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
        />
      </Field>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {submitting ? "Submitting…" : `Submit ${titles[variant]}`}
      </Button>
    </form>
  );
}
