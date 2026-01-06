"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const processSteps = [
  {
    number: 1,
    title: "Discovery & Audit",
    description:
      "The foundation of every successful project starts with understanding your business deeply.",
    details: [
      "Deep dive into your business goals and target audience",
      "Comprehensive UX audit of your current website",
      "Competitor analysis and market positioning",
      "Define clear success metrics and KPIs",
    ],
  },
  {
    number: 2,
    title: "Design & Prototype",
    description:
      "Transforming insights into beautiful, functional designs that resonate with your users.",
    details: [
      "Restructure content for better user flow",
      "Create high-fidelity UI designs in Figma",
      "Interactive prototypes for stakeholder review",
      "Design system with reusable components",
    ],
  },
  {
    number: 3,
    title: "Testing & Refinement",
    description:
      "Rigorous testing ensures every element works perfectly before launch.",
    details: [
      "Usability testing with real users",
      "Cross-browser and device compatibility",
      "Performance optimization and speed testing",
      "Iterate based on feedback until perfect",
    ],
  },
  {
    number: 4,
    title: "Implementation & Support",
    description:
      "Seamless handoff and ongoing partnership to ensure long-term success.",
    details: [
      "Developer-ready files and detailed specifications",
      "Smooth deployment and launch support",
      "Documentation and training materials",
      "Ongoing support and performance monitoring",
    ],
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full text-sm text-gray-400 mb-6"
          >
            <svg
              className="w-4 h-4 text-amber-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
            My Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          >
            I follow a strategic, structured process
            <br />
            <span className="text-gray-400">
              to ensure your website achieves measurable outcomes.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            Here&apos;s exactly how I collaborate with you from start to finish.
          </motion.p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Step Number Selector */}
          <div className="lg:col-span-2 flex lg:flex-col justify-center gap-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <motion.button
                key={step.number}
                onClick={() => setActiveStep(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <motion.span
                  animate={{
                    color: activeStep === index ? "#f59e0b" : "#374151",
                    scale: activeStep === index ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold cursor-pointer block"
                >
                  {step.number}
                </motion.span>
                {activeStep === index && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-amber-500 rounded-full lg:hidden"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {activeStep === index && (
                  <motion.div
                    layoutId="activeIndicatorDesktop"
                    className="absolute top-1/2 -translate-y-1/2 -right-4 w-1 h-8 bg-amber-500 rounded-full hidden lg:block"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Active Step Details */}
          <div className="lg:col-span-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-gradient-to-br from-[#1a1a1a] to-[#151515] border border-[#2a2a2a] rounded-3xl p-8 lg:p-10"
              >
                {/* Step Header */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="text-6xl lg:text-7xl font-bold text-amber-500/20"
                  >
                    0{processSteps[activeStep].number}
                  </motion.span>
                  <div>
                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-2xl lg:text-3xl font-bold text-white"
                    >
                      {processSteps[activeStep].title}
                    </motion.h3>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="h-0.5 bg-gradient-to-r from-amber-500 to-transparent mt-2"
                    />
                  </div>
                </div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="text-gray-300 text-lg lg:text-xl mb-8 leading-relaxed"
                >
                  {processSteps[activeStep].description}
                </motion.p>

                {/* Details List */}
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {processSteps[activeStep].details.map((detail, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start gap-3 group"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center mt-0.5 group-hover:bg-amber-500/20 transition-colors">
                        <svg
                          className="w-3.5 h-3.5 text-amber-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      <span className="text-gray-400 group-hover:text-gray-300 transition-colors">
                        {detail}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Ready to start your project with a proven process?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold rounded-full hover:from-amber-400 hover:to-amber-500 transition-all duration-300 shadow-lg shadow-amber-500/25"
          >
            Let&apos;s Work Together
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
