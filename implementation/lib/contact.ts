export const CONTACT = {
  name: "Malhotra Travels",
  phoneDisplay: "88008 26121",
  phoneHref: "tel:+918800826121",
  whatsappNumber: "918800826121",
  whatsappHref: "https://wa.me/918800826121",
  email: "its.krishnamalhotra@gmail.com",
} as const;

export function enquiryHref(destination?: string) {
  return destination
    ? `/contact?destination=${encodeURIComponent(destination)}`
    : "/contact";
}
