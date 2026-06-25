"use client";

import { motion } from "framer-motion";
import {
  Pill,
  Baby,
  Sparkles,
  Tablet,
  HeartPulse,
  Thermometer,
} from "lucide-react";

const categories = [
  {
    icon: Pill,
    name: "Prescription Drugs",
    items: "Antibiotics, Antimalarials, Pain Relief & More",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Tablet,
    name: "Over-the-Counter",
    items: "Cold & Flu, Allergies, Digestive Health",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Baby,
    name: "Baby Essentials",
    items: "Diapers, Formula, Supplements, Skincare",
    color: "bg-pink-50 text-pink-600",
  },
  {
    icon: Sparkles,
    name: "Body Care",
    items: "Skincare, Hygiene, Beauty Products",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: HeartPulse,
    name: "Vitamins & Supplements",
    items: "Multivitamins, Iron, Calcium, Omega-3",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Thermometer,
    name: "First Aid & Medical",
    items: "Bandages, Antiseptics, Medical Equipment",
    color: "bg-red-50 text-red-600",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
};

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 md:py-28 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            Our Products
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Wide Range of{" "}
            <span className="text-primary">Quality Products</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Stocking trusted brands and essential healthcare products for every
            member of your family.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 transition-all hover:shadow-lg"
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${cat.color}`}
              >
                <cat.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">
                {cat.name}
              </h3>
              <p className="text-sm text-muted-foreground">{cat.items}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-dark hover:shadow-md"
          >
            <span>Inquire About Our Full Inventory</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
