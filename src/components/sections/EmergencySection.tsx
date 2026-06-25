"use client";

import { motion } from "framer-motion";
import { Phone, Clock, AlertTriangle } from "lucide-react";

export default function EmergencySection() {
  return (
    <section className="py-16 md:py-20 bg-red-50 border-y border-red-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
              <AlertTriangle className="h-7 w-7 text-red-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-red-900">
                Need Urgent Medication?
              </h3>
              <p className="text-red-700/80 text-sm">
                We&apos;re open late every day — call us for urgent needs
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-2 text-sm text-red-700">
              <Clock className="h-4 w-4" />
              <span>Open 7AM – 10PM Daily</span>
            </div>
            <a
              href="tel:+256709760039"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-red-700 hover:shadow-md"
            >
              <Phone className="h-4 w-4" />
              <span>+256 709 760 039</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
