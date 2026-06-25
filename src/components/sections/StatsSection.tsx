"use client";

import { motion } from "framer-motion";
import { Package, Users, Truck, Award } from "lucide-react";

const stats = [
  {
    icon: Package,
    value: "500+",
    label: "Medicines & Products",
  },
  {
    icon: Users,
    value: "2,000+",
    label: "Happy Customers",
  },
  {
    icon: Truck,
    value: "All Kampala",
    label: "Delivery Coverage",
  },
  {
    icon: Award,
    value: "10+ Years",
    label: "Serving Makindye",
  },
];

export default function StatsSection() {
  return (
    <section className="relative -mt-16 z-20 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl bg-white border border-border shadow-lg p-6 md:p-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-2 p-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-2xl md:text-3xl font-bold text-foreground">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
