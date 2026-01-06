"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const roles = [
  "UI/UX Designer",
  "Front End Developer",
  "Design System Expert",
  "Problem Solver",
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/niharika-suru-844975204/",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:nihasuru54@gmail.com",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "Phone",
    href: "tel:+918978713573",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(role.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Niharika Suru
            </motion.h1>

            <motion.div 
              className="text-xl sm:text-2xl text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="text-gray-400">I am a </span>
              <span className="text-amber-400 font-semibold">
                {displayText}
                <motion.span 
                  className="inline-block"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  |
                </motion.span>
              </span>
            </motion.div>

            <motion.p 
              className="text-gray-400 text-lg max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Delivering intuitive, responsive, and accessible applications with{" "}
              <span className="text-orange-400 font-medium">2.5+ years</span>{" "}
              of experience in UI/UX design and front-end development.
            </motion.p>

            <motion.div 
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link
                href="/resume.pdf"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-amber-500/25 transform hover:scale-105 flex items-center gap-2"
              >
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
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Resume
              </Link>

              <div className="flex items-center gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors transform hover:scale-110"
                    aria-label={link.name}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-2 text-sm text-gray-500 pt-4 border-l-2 border-amber-500 pl-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <span className="italic">
                Turning lines of code into digital experiences that{" "}
                <strong className="text-gray-300">inspire and innovate.</strong>
              </span>
            </motion.div>
          </motion.div>

          {/* Right Content - Character/Illustration */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              {/* Decorative background */}
              <motion.div 
                className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full blur-3xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Character placeholder - BMO style illustration */}
              <motion.div 
                className="relative w-64 h-80 sm:w-80 sm:h-96"
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <svg
                  viewBox="0 0 200 250"
                  className="w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* BMO Body */}
                  <rect
                    x="40"
                    y="20"
                    width="120"
                    height="150"
                    rx="15"
                    fill="#5DC0A3"
                    stroke="#2D7A68"
                    strokeWidth="3"
                  />
                  {/* Screen */}
                  <rect
                    x="55"
                    y="35"
                    width="70"
                    height="55"
                    rx="5"
                    fill="#A8E6CF"
                  />
                  {/* Face */}
                  <circle cx="75" cy="55" r="5" fill="#2D2D2D" />
                  <circle cx="105" cy="55" r="5" fill="#2D2D2D" />
                  <path
                    d="M80 70 Q90 80 100 70"
                    stroke="#2D2D2D"
                    strokeWidth="2"
                    fill="none"
                  />
                  {/* D-pad */}
                  <rect x="55" y="105" width="12" height="30" rx="2" fill="#F59E0B" />
                  <rect x="49" y="113" width="24" height="12" rx="2" fill="#F59E0B" />
                  {/* Buttons */}
                  <circle cx="100" cy="110" r="8" fill="#EF4444" />
                  <circle cx="120" cy="120" r="6" fill="#3B82F6" />
                  <polygon points="138,105 145,115 131,115" fill="#3B82F6" />
                  {/* Speaker dots */}
                  <circle cx="145" cy="55" r="2" fill="#2D7A68" />
                  <circle cx="145" cy="62" r="2" fill="#2D7A68" />
                  <circle cx="145" cy="69" r="2" fill="#2D7A68" />
                  <circle cx="152" cy="55" r="2" fill="#2D7A68" />
                  <circle cx="152" cy="62" r="2" fill="#2D7A68" />
                  <circle cx="152" cy="69" r="2" fill="#2D7A68" />
                  {/* Logo */}
                  <text x="135" y="45" fill="#2D7A68" fontSize="12" fontWeight="bold">
                    BMO
                  </text>
                  {/* Legs */}
                  <rect x="60" y="170" width="8" height="40" rx="4" fill="#6B7280" />
                  <rect x="132" y="170" width="8" height="40" rx="4" fill="#6B7280" />
                  {/* Arms */}
                  <rect x="20" y="80" width="25" height="8" rx="4" fill="#6B7280" />
                  <rect x="155" y="80" width="25" height="8" rx="4" fill="#6B7280" />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
