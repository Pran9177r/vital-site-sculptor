"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { PrivacyPolicyModal } from "@/components/PrivacyPolicyModal";
import { TermsOfServiceModal } from "@/components/TermsOfServiceModal";
import { LICENSE_AGENCY, LICENSE_LOOKUP_URL, LICENSE_NUMBER, LICENSE_TYPE } from "@/lib/license";

/* Served from /public instead of res.cloudinary.com: the remote copy forced a
   cross-origin DNS + TLS handshake on the critical path and shipped the full
   700 KB original. next/image resizes it to the ~112px it is actually drawn at. */
const LOGO_URL = "/teen-harbor-logo.png";
const LOGO_WIDTH = 1619;
const LOGO_HEIGHT = 971;

const NAV = [
  { label: "About", href: "/about" },
  { label: "Treatment and Services", href: "/treatment-and-services" },
  { label: "Admissions", href: "/admissions" },
  { label: "Referrals", href: "/referrals" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const pathname = usePathname();

  // No standalone pages hiding chrome anymore

  return (
    <>
      <footer className="relative bg-[#E8F3FC] text-slate-600 border-t border-slate-200">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
          <div className="space-y-6 -ml-2">
            <Link href="/" className="inline-block -ml-2">
              <Image
                src={LOGO_URL}
                alt="Teen Harbor"
                width={LOGO_WIDTH}
                height={LOGO_HEIGHT}
                sizes="150px"
                className="h-20 w-auto"
              />
            </Link>
            <p className="text-base text-slate-500 leading-relaxed">
              Central Valley’s Residential Treatment Center for Youth. Compassionate care for
              adolescents and their families.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4 text-navy uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-3.5 text-base text-slate-600">
              {NAV.map((n) => (
                <li key={n.label}>
                  <Link
                    href={n.href}
                    className="hover:text-[#32A5DA] transition-colors inline-block"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4 text-navy uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-3.5 text-base text-slate-600">
              <li>
                <Link
                  href="/client-rights"
                  className="hover:text-[#32A5DA] transition-colors inline-block"
                >
                  Client Rights &amp; Grievances
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="hover:text-[#32A5DA] transition-colors inline-block text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setTermsOpen(true)}
                  className="hover:text-[#32A5DA] transition-colors inline-block text-left"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4 text-navy uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3.5 text-base text-slate-600">
              <li className="flex flex-col">
                <span className="font-semibold text-navy">Teen Harbor</span>
                <span>895 S. Marks</span>
                <span>Fresno, CA 93706</span>
              </li>
              <li className="pt-2">
                <a href="tel:5592341001" className="hover:text-[#32A5DA] transition-colors">
                  559-234-1001
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@teenharbor.com"
                  className="hover:text-[#32A5DA] transition-colors"
                >
                  info@teenharbor.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 px-5 pt-3 pb-3 text-center text-sm text-slate-500 space-y-1">
          <p>
            Licensed by the {LICENSE_AGENCY} · {LICENSE_TYPE} License #{LICENSE_NUMBER} ·{" "}
            <a
              href={LICENSE_LOOKUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#32A5DA] hover:underline"
            >
              Verify license
            </a>
          </p>
          <p>© {new Date().getFullYear()} Teen Harbor. All Rights Reserved.</p>
        </div>
      </footer>
      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <TermsOfServiceModal open={termsOpen} onClose={() => setTermsOpen(false)} />
    </>
  );
}
