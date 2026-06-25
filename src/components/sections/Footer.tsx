"use client";

import { Pill, Phone, MapPin, Clock, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Pill className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Medisuite <span className="text-primary">Pharmacy</span>
              </span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your trusted neighborhood pharmacy at 81 Mobutu Road, Makindye.
              Quality medicines, baby care, and body care products with free
              delivery across Kampala.
            </p>
            <p className="mt-3 text-sm text-gray-500 flex items-center gap-1">
              Made with <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" />{" "}
              for Makindye
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Products", href: "#products" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-gray-400">
                  81 Mobutu Road, Makindye
                  <br />
                  Kampala, Uganda
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="tel:+256709760039"
                  className="text-sm text-gray-400 hover:text-primary transition-colors"
                >
                  +256 709 760 039
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm text-gray-400">
                  7:00 AM – 10:00 PM Daily
                </span>
              </li>
            </ul>
          </div>

          {/* Other numbers */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Other Contacts
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="tel:+256788529989"
                  className="text-sm text-gray-400 hover:text-primary transition-colors"
                >
                  +256 788 529 989
                </a>
              </li>
              <li>
                <a
                  href="tel:+256709737850"
                  className="text-sm text-gray-400 hover:text-primary transition-colors"
                >
                  +256 709 737 850
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/256709760039"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  WhatsApp: +256 709 760 039
                </a>
              </li>
              <li className="pt-2">
                <span className="text-sm text-gray-500">
                  Also at: Yosef Building,
                  <br />
                  Ggaba Road, Kansanga
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Medisuite Pharmacy Makindye. All
            rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
