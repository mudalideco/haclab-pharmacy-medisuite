"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What are your opening hours?",
    a: "We are open every day from 7:00 AM to 10:00 PM, including weekends and public holidays.",
  },
  {
    q: "Do you offer delivery?",
    a: "Yes! We offer free delivery across Kampala. Orders placed before 6 PM are delivered the same day. Simply call or WhatsApp us at +256 709 760 039 to place your delivery order.",
  },
  {
    q: "Do you stock baby care products?",
    a: "Absolutely! We have a comprehensive selection of baby care products including diapers, nutritional supplements, baby formulas, and skincare products for babies.",
  },
  {
    q: "Can I get prescription medicines at your pharmacy?",
    a: "Yes, we stock a wide range of prescription medications for various health conditions. Our pharmacists provide expert counseling on proper usage and dosage.",
  },
  {
    q: "Where exactly are you located?",
    a: "We are located at 81 Mobutu Road, Makindye, Kampala. You can also find us at our second location at the Yosef Building on Ggaba Road, Kansanga.",
  },
  {
    q: "Do you have body care and beauty products?",
    a: "Yes, we offer a wide range of body care products, skincare essentials, hygiene items, and beauty products from trusted brands.",
  },
  {
    q: "How can I contact you?",
    a: "You can call or WhatsApp us at +256 709 760 039, +256 788 529 989, or +256 709 737 850. You can also visit us in person at our Makindye location.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Frequently Asked{" "}
            <span className="text-primary">Questions</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Everything you need to know about Medisuite Pharmacy Makindye.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-2xl border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 bg-white px-6 py-4 text-left transition-colors hover:bg-muted/50"
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-foreground text-sm sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border px-6 py-4 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-muted-foreground text-sm">
            Still have questions?{" "}
            <a
              href="#contact"
              className="text-primary font-semibold hover:underline"
            >
              Contact us
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
