"use client";

import { motion } from "framer-motion";
import {
  Pill,
  Baby,
  Sparkles,
  Truck,
  Stethoscope,
  HeartPulse,
} from "lucide-react";

const services = [
  {
    icon: Pill,
    title: "Prescription Medicines",
    description:
      "Wide range of prescription medications for various health conditions. Our pharmacists provide expert counseling on dosage and usage.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Baby,
    title: "Baby Care Products",
    description:
      "Complete range of baby essentials including diapers, nutritional supplements, formulas, and baby skincare products.",
    color: "bg-pink-50 text-pink-600",
  },
  {
    icon: Sparkles,
    title: "Body Care & Beauty",
    description:
      "Premium body care products, skincare essentials, hygiene items, and beauty wellness products from trusted brands.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description:
      "Convenient delivery services throughout Kampala. Get your medications and products delivered right to your doorstep.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Stethoscope,
    title: "Health Consultations",
    description:
      "Professional health advice and medication counseling from our knowledgeable pharmacy team.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: HeartPulse,
    title: "Wellness Products",
    description:
      "Vitamins, supplements, and wellness products to support your family's overall health and vitality.",
    color: "bg-rose-50 text-rose-600",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            Our Services
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Everything You Need for{" "}
            <span className="text-primary">Better Health</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From prescription medicines to baby care essentials — we&apos;ve got
            your family covered.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group rounded-2xl border border-border bg-white p-6 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${service.color}`}
              >
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
