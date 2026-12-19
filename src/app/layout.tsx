import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Future Fly Tours & Travels — Your Journey Begins With Us",
    template: "%s — Future Fly Tours & Travels",
  },
  description:
    "Premium travel agency in Dhaka, Bangladesh offering flight bookings, tour packages, hotel reservations and visa assistance worldwide.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-800">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
