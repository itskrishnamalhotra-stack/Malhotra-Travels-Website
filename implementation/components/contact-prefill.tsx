"use client";

import { useSearchParams } from "next/navigation";
import FlightEnquiryForm from "@/components/flight-enquiry-form";

export default function ContactPrefill() {
  const params = useSearchParams();
  const initial = {
    tripType: params.get("tripType") || "",
    from: params.get("from") || "",
    destination: params.get("destination") || "",
    departure: params.get("departure") || "",
    returnDate: params.get("returnDate") || "",
    passengers: params.get("passengers") || "",
  };
  return <FlightEnquiryForm key={params.toString()} initial={initial} />;
}
