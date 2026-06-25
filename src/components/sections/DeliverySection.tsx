"use client";

import { motion } from "framer-motion";
import {
  Truck,
  MapPin,
  Clock,
  CheckCircle,
  PackageCheck,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Free delivery within Kampala for all orders",
  },
  {
    icon: Clock,
    title: "Quick Service",
    description: "Same-day delivery for orders placed before 6PM",
  },
  {
    icon: MapPin,
    title: "Wide Coverage",
    description: "Delivering to all neighborhoods in Kampala",
  },
  {
    icon: PackageCheck,
    title: "Safe & Secure",
    description: "Properly packaged medications delivered to your door",
  },
];

export default function DeliverySection() {
  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-emerald-200 font-semibold text-sm tracking-widest uppercase mb-3">
            Delivery Service
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            We Bring Health to{" "}
            <span className="text-emerald-300">Your Doorstep</span>
          </h2>
          <p className="mt-4 text-emerald-100/80 text-lg">
            Don&apos;t have time to visit us? No problem — we deliver your
            medications and products right to your home or office.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <feat.icon className="h-6 w-6 text-emerald-300" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">
                {feat.title}
              </h3>
              <p className="text-sm text-emerald-100/70">{feat.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <CheckCircle className="h-5 w-5 text-emerald-300" />
          <span className="text-white/80 text-sm">
            Call or WhatsApp us at{" "}
            <strong className="text-white">+256 709 760 039</strong> to place
            your delivery order
          </span>
        </motion.div>
      </div>
    </section>
  );
}
