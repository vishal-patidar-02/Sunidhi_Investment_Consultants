export function buildWhatsAppUrl(base: string, message: string) {
  const url = new URL(base);
  if (
    url.protocol !== "https:" ||
    url.hostname !== "wa.me" ||
    !/^\/[0-9]+$/.test(url.pathname)
  )
    throw new Error("Invalid WhatsApp contact URL.");
  url.searchParams.set("text", message);
  return url.toString();
}

export function enquiryMessage(details: {
  name: string;
  phone: string;
  email?: string;
  service: string;
  message: string;
  time: string;
  followUp: boolean;
}) {
  return [
    "WEBSITE CONSULTATION ENQUIRY",
    "Hello Smita ji, I would like to discuss my financial goals with Sunidhi Investments Consultancy.",
    "",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    ...(details.email ? [`Email: ${details.email}`] : []),
    `Interested in: ${details.service}`,
    `Best time to connect (IST): ${details.time}`,
    "",
    `My goals: ${details.message}`,
    "",
    "I consent to being contacted about this enquiry.",
    `Related follow-up permission: ${details.followUp ? "Yes, please follow up about this enquiry." : "Not requested."}`,
    "Please confirm a suitable consultation time.",
  ].join("\n");
}
