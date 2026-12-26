import Link from "next/link";
import { Flame, MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/menu";

export function Footer() {
  return (
    <footer className="bg-[#1C1917] text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
                <Flame className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
              </span>
              <div>
                <p className="font-display text-xl font-black text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                  Malingo Street · Molyko, Buea
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
              Buea&apos;s 4.5★ neighborhood kitchen for rotisserie shawarma,
              crispy golden chicken, smashed burgers, fresh pizza &amp; rapid
              Molyko and UB campus delivery.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Visit or Call Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href="tel:+237678140682"
                  className="hover:text-white"
                >
                  {BUSINESS_PHONE_DISPLAY} (Call &amp; WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>Open Daily: 9:00 AM – 11:00 PM</span>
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
                  Order Menu
                </a>
              </li>
              <li>
                <a href="#track" className="hover:text-[#F59E0B]">
                  Live Order Tracker
                </a>
              </li>
              <li>
                <a href="#catering" className="hover:text-[#F59E0B]">
                  UB Campus &amp; Event Catering
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink(
                    "Hello Dolly Fast Food! I would like to place an order."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F59E0B]"
                >
                  Order on WhatsApp
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-400 hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Staff Kitchen Portal (/admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}, Malingo Street,
            Molyko, Buea. All rights reserved.
          </p>
          <p>Prices in Central African CFA Franc (XAF)</p>
        </div>
      </div>
    </footer>
  );
}
