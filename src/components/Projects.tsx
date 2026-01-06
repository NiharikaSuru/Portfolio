"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./ScrollReveal";

const projects = [
  {
    title: "Genesis - CRM Application",
    description: "A comprehensive CRM application for the real estate domain. Designed and developed responsive, user-friendly UI components with iterative UX enhancements.",
    image: "/projects/genesis.png",
    technologies: [
      { name: "Angular", color: "bg-red-600" },
      { name: "PrimeNG", color: "bg-blue-500" },
      { name: "Tailwind", color: "bg-cyan-500" },
      { name: "Figma", color: "bg-purple-500" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Revup - Full Stack Application",
    description: "A modern application built with React, Next.js, Node.js, and MySQL. Implemented RESTful APIs, stored procedures, and scalable features.",
    image: "/projects/revup.png",
    technologies: [
      { name: "React", color: "bg-blue-500" },
      { name: "Next.js", color: "bg-white text-black" },
      { name: "Node.js", color: "bg-green-600" },
      { name: "ShadCN", color: "bg-gray-600" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Adobe to Figma Migration",
    description: "Led the migration of Genesis UX designs from Adobe XD to Figma, building reusable component library enabling 30% faster prototyping.",
    image: "/projects/figma-migration.png",
    technologies: [
      { name: "Figma", color: "bg-purple-500" },
      { name: "Adobe XD", color: "bg-pink-600" },
      { name: "Design System", color: "bg-amber-500" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Leads Tracker & QAstra",
    description: "Designed clean, user-centric interfaces using Figma based on business requirements. Created responsive layouts focused on usability and visual consistency.",
    image: "/projects/leads-tracker.png",
    technologies: [
      { name: "Figma", color: "bg-purple-500" },
      { name: "UI/UX", color: "bg-amber-500" },
      { name: "Responsive", color: "bg-cyan-500" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      className="group bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-amber-500/50 transition-colors"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      {/* Project Image Placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-[#3a3a3a] rounded-xl flex items-center justify-center mb-2">
              <svg
                className="w-8 h-8 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="text-gray-500 text-xs">Project Preview</p>
          </div>
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <Link
            href={project.liveUrl}
            className="p-2 bg-amber-500 rounded-full text-black hover:bg-amber-600 transition-colors"
            aria-label="View Live"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
          <Link
            href={project.githubUrl}
            className="p-2 bg-white rounded-full text-black hover:bg-gray-200 transition-colors"
            aria-label="View Code"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{project.description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, techIndex) => (
            <motion.span
              key={techIndex}
              className={`px-2 py-1 rounded text-xs font-medium ${tech.color}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + techIndex * 0.05 }}
            >
              {tech.name}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Projects
            </h2>
            <p className="text-gray-400 max-w-2xl">
              A selection of my recent work. Each project represents a unique
              challenge and solution.
            </p>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        {/* View All Link */}
        <ScrollReveal delay={0.4}>
          <div className="mt-12 text-center">
            <motion.div
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="inline-block"
            >
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors"
              >
                View all projects
                <svg
                  className="w-4 h-4"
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
              </Link>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
