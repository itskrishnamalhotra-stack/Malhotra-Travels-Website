"use client";

import { FormEvent, useEffect, useState } from "react";
import { CONTACT } from "@/lib/contact";

type Initial = {
  tripType?: string;
  from?: string;
  destination?: string;
  departure?: string;
  returnDate?: string;
  passengers?: string;
};

export default function FlightEnquiryForm({ initial = {} }: { initial?: Initial }) {
  const [tripType, setTripType] = useState(initial.tripType === "one-way" ? "one-way" : "round-trip");
  const [from, setFrom] = useState(initial.from || "");
  const [destination, setDestination] = useState(initial.destination || "");
  const [departure, setDeparture] = useState(initial.departure || "");
  const [returnDate, setReturnDate] = useState(initial.returnDate || "");
  const [passengers, setPassengers] = useState(initial.passengers || "1");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const today = new Date().toISOString().slice(0, 10);
  const field = "mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base text-text-primary outline-none focus:border-[#467000] focus:ring-2 focus:ring-accent-green/40";

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) || "").trim();
    if (tripType === "round-trip" && read("returnDate") < read("departure")) {
      setError("Return date must be after the departure date.");
      return;
    }
    setError("");
    const method = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const lines = [
      "Hello Malhotra Travels, I would like to enquire about flight tickets.",
      "",
      `Trip: ${tripType === "one-way" ? "One way" : "Round trip"}`,
      `From: ${read("from")}`,
      `To: ${read("destination")}`,
      `Departure: ${read("departure")}`,
      ...(tripType === "round-trip" ? [`Return: ${read("returnDate")}`] : []),
      `Passengers: ${read("passengers")}`,
      `Name: ${read("name")}`,
      `Phone: ${read("phone")}`,
      ...(read("email") ? [`Email: ${read("email")}`] : []),
      ...(read("notes") ? [`Notes: ${read("notes")}`] : []),
    ];
    const message = lines.join("\n");
    if (method === "email") {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Flight ticket enquiry — Malhotra Travels")}&body=${encodeURIComponent(message)}`;
    } else {
      window.open(`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <form onSubmit={send} className="rounded-[28px] border border-black/10 bg-white p-5 shadow-[0_20px_70px_rgba(0,0,0,0.08)] sm:p-8" aria-label="Flight ticket enquiry">
      <h2 className="font-display text-2xl font-bold md:text-3xl">Your flight details</h2>
      <p className="mt-2 text-base text-text-muted">Tell us what you need. We’ll discuss available options with you directly.</p>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Trip type">
        {(["round-trip", "one-way"] as const).map(type => <button key={type} type="button" aria-pressed={tripType === type} onClick={() => setTripType(type)} className={`min-h-11 rounded-full border px-5 text-sm font-bold ${tripType === type ? "border-text-primary bg-text-primary text-white" : "border-black/15 bg-white text-text-primary"}`}>{type === "one-way" ? "One way" : "Round trip"}</button>)}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Flying from<input className={field} name="from" value={from} onChange={e => setFrom(e.target.value)} placeholder="City or airport" required /></label>
        <label className="text-sm font-semibold">Flying to<input className={field} name="destination" value={destination} onChange={e => setDestination(e.target.value)} placeholder="City or airport" required /></label>
        <label className="text-sm font-semibold">Departure date<input className={field} name="departure" type="date" min={today} value={departure} onChange={e => setDeparture(e.target.value)} onInput={e => setDeparture(e.currentTarget.value)} required /></label>
        {tripType === "round-trip" && <label className="text-sm font-semibold">Return date<input className={field} name="returnDate" type="date" min={departure || today} value={returnDate} onChange={e => setReturnDate(e.target.value)} onInput={e => setReturnDate(e.currentTarget.value)} required /></label>}
        <label className="text-sm font-semibold">Passengers<input className={field} name="passengers" type="number" min="1" max="9" inputMode="numeric" value={passengers} onChange={e => setPassengers(e.target.value)} required /></label>
        <label className="text-sm font-semibold">Your name<input className={field} name="name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Full name" required /></label>
        <label className="text-sm font-semibold">Phone number<input className={field} name="phone" type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Your contact number" required /></label>
        <label className="text-sm font-semibold">Email address <span className="font-normal text-text-muted">(optional)</span><input className={field} name="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
        <label className="text-sm font-semibold sm:col-span-2">Anything else? <span className="font-normal text-text-muted">(optional)</span><textarea className={`${field} min-h-28 resize-y`} name="notes" value={notes} onChange={e => setNotes(e.target.value)} maxLength={1000} placeholder="Preferred times, cabin class, or any questions" /></label>
      </div>
      {error && <p role="alert" className="mt-4 text-sm font-semibold text-red-700">{error}</p>}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button type="submit" value="whatsapp" disabled={!ready} className="min-h-12 rounded-full bg-accent-green px-7 py-3 text-base font-bold hover:brightness-95 disabled:cursor-wait disabled:opacity-60">Continue on WhatsApp</button>
        <button type="submit" value="email" disabled={!ready} className="min-h-12 rounded-full border border-text-primary px-7 py-3 text-base font-bold hover:bg-black/5 disabled:cursor-wait disabled:opacity-60">Continue by email</button>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-text-muted">Your chosen app opens with the enquiry filled in. Please press Send there to deliver it. No payment or ticket booking takes place here.</p>
    </form>
  );
}
