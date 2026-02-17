"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "./language-provider";

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            {t.cta.title}
          </h2>
          <p className="mt-6 text-lg text-emerald-100 max-w-2xl mx-auto">
            {t.cta.subtitle}
          </p>

          {/* Feature badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {t.cta.features.map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-white/90"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                {feature}
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-emerald-700 font-bold rounded-full shadow-2xl transition-all text-lg"
            >
              {t.cta.button}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-full border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all text-lg"
            >
              {t.cta.buttonSecondary}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
