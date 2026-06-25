"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

const reasons = [
  "Licensed and trusted pharmacy serving the Makindye community",
  "Knowledgeable pharmacists providing expert health advice",
  "Comprehensive range of medicines, baby care & body care products",
  "Free delivery services across Kampala for your convenience",
  "Commitment to safe, high-quality patient-centered care",
  "Wide selection of trusted local and international brands",
  "Open daily from 7AM to 10PM — including weekends",
  "Professional and respectful customer service always",
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Setting the Standard in{" "}
              <span className="text-primary">Community Pharmacy</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              At Medisuite Pharmacy Makindye, we go beyond just dispensing
              medicines. We are your partners in health, committed to providing
              exceptional service and care.
            </p>

            <div className="mt-8 space-y-3.5">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                alt="Medisuite Pharmacy team serving customers"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-3 -left-3 bg-primary-light text-primary rounded-xl px-4 py-2.5 shadow-md hidden md:block">
              <p className="text-sm font-bold">★ Trusted by 2,000+ Customers</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
