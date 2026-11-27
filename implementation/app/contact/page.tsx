import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FlightEnquiryForm from "@/components/flight-enquiry-form";
import ContactPrefill from "@/components/contact-prefill";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Get in Touch | Malhotra Travels",
  description: "Ask Malhotra Travels about flight tickets. Share your route and travel dates by WhatsApp or email.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f5f8f0] px-4 pb-20 pt-12 md:px-8 md:pt-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="contact-copy-enter lg:pt-10">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#467000]">Get in touch</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-6xl">Let’s talk about your next flight.</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-text-muted">Send us your route and dates, or reach out directly. Malhotra Travels handles air ticket enquiries and helps you find options that fit your plans.</p>
            <div className="mt-10 space-y-5 rounded-3xl border border-black/10 bg-white p-6">
              <div><p className="text-sm font-semibold text-text-muted">Call us</p><a className="mt-1 inline-block text-xl font-bold underline decoration-accent-green decoration-4 underline-offset-4" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a><p className="mt-3"><a className="font-semibold text-[#467000] underline underline-offset-4" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p></div>
              <div><p className="text-sm font-semibold text-text-muted">Email</p><a className="mt-1 break-all text-base font-bold underline decoration-accent-green decoration-4 underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
            </div>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-text-muted">Flight availability and fares can change. We’ll confirm any option with you before you make a booking.</p>
          </div>
          <div id="contact-form" className="contact-form-enter">
            <Suspense fallback={<FlightEnquiryForm />}>
              <ContactPrefill />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
