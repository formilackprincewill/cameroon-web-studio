import Link from "next/link";
import { Flame, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/menu";

export default function Footer() {
  return (
    <footer className="bg-[#18181B] text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B91C1C]">
                <Flame className="h-5 w-5 text-[#F59E0B]" />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs uppercase tracking-widest text-[#F59E0B]">
                  Crispy Chicken · Grills · Bar
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
              Serving hot crispy chicken buckets, charcoal-roasted fish,
              authentic Cameroonian dishes, and ice-cold bar drinks daily at Pa
              Mbunda Junction, Kosala 3.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Find Us in Kumba
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={buildWhatsAppLink(`Hello ${BUSINESS_NAME}!`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {BUSINESS_PHONE_DISPLAY} (Phone &amp; WhatsApp)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#menu" className="hover:text-[#F59E0B]">
                  Full Menu &amp; Cart
                </a>
              </li>
              <li>
                <a href="#order-book" className="hover:text-[#F59E0B]">
                  Order Takeaway / Book Table
                </a>
              </li>
              <li>
                <a href="#track" className="hover:text-[#F59E0B]">
                  Track Your Order
                </a>
              </li>
              <li>
                <a href="#catering" className="hover:text-[#F59E0B]">
                  Event Catering &amp; Groups
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#F59E0B] hover:underline"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p>Kosala 3, Pa Mbunda Junction · Kumba, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
