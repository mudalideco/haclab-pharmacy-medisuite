"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

const hours = [
  { day: "Monday - Sunday", hours: "7:00 AM – 10:00 PM" },
];

export default function LocationSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
              Visit Us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Find Medisuite Pharmacy in{" "}
              <span className="text-primary">Makindye</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Conveniently located on Mobutu Road, we are easily accessible
              from all parts of Makindye and greater Kampala.
            </p>

            <div className="mt-8 space-y-5">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Address</h3>
                  <p className="text-muted-foreground text-sm">
                    81 Mobutu Road, Makindye
                    <br />
                    Kampala, Central Region, Uganda
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Opening Hours</h3>
                  <div className="mt-1 space-y-1">
                    {hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex gap-4 text-sm text-muted-foreground"
                      >
                        <span className="font-medium min-w-[150px]">
                          {h.day}
                        </span>
                        <span>{h.hours}</span>
                      </div>
                    ))}
                    <p className="text-xs text-primary font-medium mt-1">
                      Open every day including weekends & public holidays
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Phone / WhatsApp</h3>
                  <p className="text-muted-foreground text-sm">
                    +256 709 760 039
                    <br />
                    +256 788 529 989
                    <br />
                    +256 709 737 850
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/256709760039"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-dark hover:shadow-md"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.1234!2d32.5825!3d-0.3058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTgnMjAuOSJTIDMywrAzNScwMC4wIkU!5e0!3m2!1sen!2sug!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Medisuite Pharmacy Makindye Location"
                className="rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
