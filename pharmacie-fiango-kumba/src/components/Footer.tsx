import Link from "next/link";
import { Cross, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  const whatsappUrl = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} (Bai Bikom, Fiango), I have a question for the pharmacist.`
  );

  return (
    <footer className="bg-[#0D4F4F] text-[#F9FBF9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Cross className="h-5 w-5 text-[#86EFAC]" strokeWidth={2.75} />
              </span>
              <div>
                <p className="font-editorial text-xl font-semibold">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs text-[#F9FBF9]/70">
                  Community Pharmacy · Bai Bikom, Fiango
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F9FBF9]/75">
              Accessible, licensed pharmaceutical care for households, chronic
              care patients, and clinics in Fiango and across Kumba. Genuine
              stock, clear advice, and fast counter pickup.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86EFAC]">
              Location &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F9FBF9]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#86EFAC]" />
                <span>{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#86EFAC]" />
                <a
                  href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                  className="hover:underline"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#86EFAC]" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp Pharmacist Desk
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86EFAC]">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F9FBF9]/80">
              <li>
                <a href="#catalog" className="hover:text-white">
                  Pharmacy Care Catalog
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-white">
                  Prescription Reserve &amp; Consult
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-white">
                  Live Refill Status Tracker
                </a>
              </li>
              <li>
                <a href="#supply" className="hover:text-white">
                  Stock Check &amp; Clinic Supply
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#86EFAC] hover:text-white"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#F9FBF9]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
            Guide prices in XAF are subject to prescription verification at the
            counter.
          </p>
          <p>Bai Bikom, Fiango · Kumba, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
