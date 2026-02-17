"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useLanguage } from "./language-provider";

export function Workflow() {
  const { t } = useLanguage();

  return (
    <section id="workflow" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-medium mb-4">
            {t.workflow.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
            {t.workflow.title}
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
              {t.workflow.titleAccent}
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t.workflow.subtitle}
          </p>
        </motion.div>

        {/* Workflow steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connection line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-300 via-teal-400 to-cyan-400 dark:from-emerald-700 dark:via-teal-600 dark:to-cyan-600 hidden md:block -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
            {t.workflow.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-4">
                  {i === 4 ? (
                    <Check className="w-7 h-7 text-white" />
                  ) : (
                    <span className="text-xl font-bold text-white">{i + 1}</span>
                  )}
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                  {step.label}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {step.description}
                </p>
                {/* Arrow for mobile */}
                {i < 4 && (
                  <div className="flex justify-center my-2 md:hidden">
                    <ArrowRight className="w-5 h-5 text-emerald-400 rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
