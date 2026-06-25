"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah N.",
    text: "Medisuite Pharmacy has been a lifesaver for our family. Their baby care section is incredible — I can get everything I need for my little one in one place. The staff is always so helpful!",
    rating: 5,
    location: "Makindye",
  },
  {
    name: "Peter K.",
    text: "I've been getting my prescription medicines from Medisuite for years. They're professional, well-stocked, and the delivery service means I don't have to travel when I'm unwell. Highly recommend!",
    rating: 5,
    location: "Kampala",
  },
  {
    name: "Grace M.",
    text: "The best pharmacy in Makindye! Their body care products are top quality and reasonably priced. Plus the team actually takes time to explain how to use medications properly.",
    rating: 5,
    location: "Makindye",
  },
  {
    name: "David O.",
    text: "Open every day until 10PM — this is a game changer for emergencies. I called late one evening and they arranged delivery within the hour. Exceptional service!",
    rating: 5,
    location: "Kampala",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () =>
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            What Our{" "}
            <span className="text-primary">Customers Say</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Real feedback from the community we serve every day.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl border border-border p-8 md:p-10 shadow-sm text-center"
              >
                <Quote className="h-8 w-8 text-primary/20 mx-auto mb-4" />
                <p className="text-lg md:text-xl text-foreground leading-relaxed italic mb-6">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="flex justify-center gap-1 mb-3">
                  {Array.from({ length: testimonials[current].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-amber-400 text-amber-400"
                      />
                    )
                  )}
                </div>
                <p className="font-bold text-foreground">
                  {testimonials[current].name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[current].location}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white hover:bg-muted transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 text-muted-foreground" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    i === current
                      ? "bg-primary w-6"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white hover:bg-muted transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
