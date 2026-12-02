export function requestConsultation(service: string, message?: string) {
  window.dispatchEvent(
    new CustomEvent("sunidhi:consultation", { detail: { service, message } }),
  );
  document
    .getElementById("contact")
    ?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
}
