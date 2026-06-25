"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Heart, Star } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Quality Assured",
    description: "All medicines sourced from trusted manufacturers",
  },
  {
    icon: Heart,
    title: "Patient-Centered",
    description: "Your health and well-being are our top priority",
  },
  {
    icon: Star,
    title: "Professional Care",
    description: "Knowledgeable staff providing informed guidance",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop"
                alt="Medisuite Pharmacy Makindye interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-primary text-white rounded-xl px-5 py-3 shadow-lg hidden md:block">
              <p className="text-sm font-semibold">Health Care Made Easy</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
              About Us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Your Trusted Pharmacy in{" "}
              <span className="text-primary">Makindye</span>
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Medisuite Pharmacy Makindye is a comprehensive pharmacy located
                at 81 Mobutu Road in the heart of Makindye, Kampala. We are
                dedicated to delivering safe, high-quality patient-centered care
                with professionalism and respect.
              </p>
              <p>
                More than just a pharmacy, we also operate as a dedicated baby
                and body care center, catering to the diverse health and
                wellness needs of the local community. Our commitment to
                accessible healthcare products for every Ugandan is at the core
                of everything we do.
              </p>
              <p>
                With a growing customer base and a team that is both competent
                and knowledgeable in medical matters, we ensure every customer
                receives appropriate guidance regarding their health needs.
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {values.map((val, i) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center gap-2 rounded-xl bg-white border border-border p-4"
                >
                  <val.icon className="h-5 w-5 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    {val.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {val.description}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
