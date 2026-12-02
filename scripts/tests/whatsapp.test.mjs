import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppUrl,
  enquiryMessage,
} from "../../artifacts/sunidhi-investments/src/lib/whatsapp.ts";

test("messages preserve line breaks, Unicode and reserved URL characters", () => {
  const message =
    "Hello Smita ji\nEducation & retirement? ₹5,000 + monthly\nनमस्ते";
  const url = new URL(buildWhatsAppUrl("https://wa.me/919893091404", message));
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.pathname, "/919893091404");
  assert.equal(url.searchParams.get("text"), message);
});
test("WhatsApp links reject unrelated destinations", () => {
  for (const base of [
    "https://example.com/919893091404",
    "http://wa.me/919893091404",
    "javascript:alert(1)",
    "https://wa.me/not-a-number",
  ])
    assert.throws(() => buildWhatsAppUrl(base, "Hello"));
});
test("enquiries include lead context and only requested follow-up permission", () => {
  const details = {
    name: "Test Visitor",
    phone: "9000000000",
    service: "SIP Planning",
    message: "Education in 10 years.",
    time: "Morning",
    followUp: false,
  };
  const message = enquiryMessage(details);
  assert.match(message, /WEBSITE CONSULTATION ENQUIRY/);
  assert.match(message, /Interested in: SIP Planning/);
  assert.match(message, /Best time to connect \(IST\): Morning/);
  assert.match(message, /Related follow-up permission: Not requested/);
  assert.doesNotMatch(message, /Email:/);
  assert.match(
    enquiryMessage({ ...details, email: "test@example.com", followUp: true }),
    /Yes, please follow up/,
  );
});
