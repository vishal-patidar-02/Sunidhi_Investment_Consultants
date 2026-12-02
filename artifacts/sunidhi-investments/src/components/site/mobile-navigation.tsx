import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { useLocation } from "wouter";
import { siteConfig } from "@/config/site";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Logo } from "./logo";

export function MobileNavigation({
  onClose,
  onContactClick,
}: {
  onClose: () => void;
  onContactClick: () => void;
}) {
  const [location] = useLocation();
  const prefix = location === "/" ? "" : "/";
  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent
        side="right"
        className="w-[min(90vw,380px)] overflow-y-auto p-6"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document
            .querySelector<HTMLButtonElement>(
              '[data-testid="button-mobile-menu"]',
            )
            ?.focus();
        }}
      >
        <SheetTitle className="sr-only">Main navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Explore Sunidhi’s services, financial goals, client stories and
          contact options.
        </SheetDescription>
        <div className="mb-8 mt-7">
          <Logo variant="header" />
        </div>
        <nav
          className="grid gap-2 border-y border-border py-5"
          aria-label="Mobile navigation"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={`${prefix}${item.href}`}
              onClick={onClose}
              className="flex min-h-12 items-center rounded-md px-3 text-base font-semibold text-primary hover:bg-secondary"
              data-testid={`link-mobile-${item.label.toLowerCase().replaceAll(" ", "-")}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="button-primary mt-6 w-full"
          onClick={() => {
            onClose();
            onContactClick();
          }}
          data-testid="button-mobile-consultation"
        >
          <CalendarDays size={17} />
          Book a consultation
        </button>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <a href={siteConfig.contact.phone.href} className="button-outline">
            <Phone size={16} />
            Call
          </a>
          <a
            href={siteConfig.contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="button-outline"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </div>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          401-B Kalindi Square, AB Road,
          <br />
          Indore, Madhya Pradesh 452010
        </p>
      </SheetContent>
    </Sheet>
  );
}
