"use client";

import { motion } from "framer-motion";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./ScrollReveal";

const coreTechnologies = [
  {
    name: "Angular",
    icon: (
      <svg className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9.931 12.645h4.138l-2.07-4.908m0-7.737L.68 3.982l1.726 14.771L12 24l9.596-5.242L23.32 3.984 11.999.001zm7.064 18.31h-2.638l-1.422-3.503H8.996l-1.422 3.504h-2.64L12 2.65z" />
      </svg>
    ),
  },
  {
    name: "React.js",
    icon: (
      <svg className="w-6 h-6 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.167 2.167 0 0 0-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44a23.476 23.476 0 0 0-3.107-.534A23.892 23.892 0 0 0 12.769 4.7c1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442a22.73 22.73 0 0 0-3.113.538 15.02 15.02 0 0 1-.254-1.42c-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87a25.64 25.64 0 0 1-4.412.005 26.64 26.64 0 0 1-1.183-1.86c-.372-.64-.71-1.29-1.018-1.946a25.17 25.17 0 0 1 1.013-1.954c.38-.66.773-1.286 1.18-1.868A25.245 25.245 0 0 1 12 8.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933a25.952 25.952 0 0 0-1.345-2.32zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493a23.966 23.966 0 0 0-1.1-2.98c.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98a23.142 23.142 0 0 0-1.086 2.964c-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39a25.819 25.819 0 0 0 1.341-2.338zm-9.945.02c.22.38.46.747.704 1.108.243.36.485.71.73 1.053-.7-.106-1.37-.236-2.006-.39.186-.636.405-1.29.672-1.98v.208zm4.89 2.81c-.462.462-.91.85-1.35 1.178-.447-.32-.89-.704-1.34-1.166.44.025.895.037 1.35.037.455 0 .91-.012 1.345-.037l-.005-.012z" />
      </svg>
    ),
  },
  {
    name: "HTML/CSS/SASS",
    icon: (
      <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg className="w-6 h-6 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    ),
  },
];

const backendCloud = [
  {
    name: "Figma",
    icon: (
      <svg className="w-6 h-6 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
      </svg>
    ),
  },
  {
    name: "Adobe XD",
    icon: (
      <svg className="w-6 h-6 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M42.5 0h-36C2.9 0 0 2.9 0 6.5v36C0 46.1 2.9 49 6.5 49h36c3.6 0 6.5-2.9 6.5-6.5v-36C49 2.9 46.1 0 42.5 0zM21.5 33.5h-4.3L12.8 25l-4.3 8.5H4l6.8-12.3L4.5 9.5h4.3l4.1 8l4.1-8h4.3l-6.3 11.5L21.5 33.5zM43.5 33.5h-3.8v-2.3c-1.2 1.8-3 2.8-5.3 2.8c-2 0-3.7-0.7-5-2.2s-1.9-3.5-1.9-6.1c0-2.6 0.7-4.8 2-6.4s3.1-2.4 5.2-2.4c2.1 0 3.7 0.9 4.9 2.5V9.5h3.8L43.5 33.5zM35.6 31c1.2 0 2.3-0.5 3-1.4c0.8-0.9 1.2-2.2 1.2-3.8c0-1.6-0.4-2.9-1.2-3.8c-0.8-0.9-1.8-1.4-3-1.4s-2.2 0.5-3 1.4c-0.8 0.9-1.2 2.2-1.2 3.8c0 1.6 0.4 2.9 1.2 3.8C33.4 30.5 34.4 31 35.6 31z" />
      </svg>
    ),
  },
  {
    name: "Balsamiq",
    icon: (
      <div className="w-6 h-6 bg-gradient-to-r from-red-400 to-red-600 rounded flex items-center justify-center text-white text-xs font-bold">B</div>
    ),
  },
  {
    name: "PrimeNG",
    icon: (
      <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">P</div>
    ),
  },
];

const devTools = [
  {
    name: "GitHub Copilot",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "Jira",
    icon: (
      <svg className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.005 1.005 0 0 0 23.013 0z" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" />
      </svg>
    ),
  },
  {
    name: "Lambda Test",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const professionalSkills = [
  {
    name: "Problem Solving",
    description: "Breaking down complex challenges into user-centric solutions",
    icon: "🧩",
    color: "bg-blue-500",
  },
  {
    name: "Cross-Functional Teamwork",
    description: "Effective collaboration with BA, QA, and development teams",
    icon: "👥",
    color: "bg-purple-500",
  },
  {
    name: "Attention to Detail",
    description: "Ensuring pixel-perfect designs and clean code",
    icon: "🎯",
    color: "bg-amber-500",
  },
  {
    name: "Communication",
    description: "Engaging stakeholders and presenting design solutions",
    icon: "💬",
    color: "bg-green-500",
  },
];

function SkillCard({ name, icon }: { name: string; icon: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, borderColor: "rgba(245, 158, 11, 0.5)" }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl transition-all duration-300"
    >
      {icon}
      <span className="text-gray-200">{name}</span>
    </motion.div>
  );
}

function ProfessionalSkillCard({
  skill,
}: {
  skill: (typeof professionalSkills)[0];
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, borderColor: "rgba(245, 158, 11, 0.5)" }}
      transition={{ duration: 0.2 }}
      className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`w-8 h-8 ${skill.color} rounded-lg flex items-center justify-center text-lg`}
        >
          {skill.icon}
        </span>
        <h4 className="text-white font-semibold">{skill.name}</h4>
      </div>
      <p className="text-gray-400 text-sm">{skill.description}</p>
    </motion.div>
  );
}

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Tools & Skills
            </h2>
            <p className="text-gray-400 max-w-2xl">
              My expertise combines technical proficiency with professional
              skills, enabling me to deliver comprehensive solutions while
              effectively collaborating with teams and stakeholders.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Core Technologies */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h3 variants={itemVariants} className="text-white font-semibold mb-2">
                Core Technologies
              </motion.h3>
              <motion.p variants={itemVariants} className="text-gray-500 text-sm mb-4">
                Primary technologies I use for building modern web applications
              </motion.p>
              <motion.div variants={containerVariants} className="grid grid-cols-2 gap-3">
                {coreTechnologies.map((tech, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <SkillCard name={tech.name} icon={tech.icon} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Development Tools */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h3 variants={itemVariants} className="text-white font-semibold mb-2">Development Tools</motion.h3>
              <motion.p variants={itemVariants} className="text-gray-500 text-sm mb-4">
                Essential tools for development workflow and deployment
              </motion.p>
              <motion.div variants={containerVariants} className="grid grid-cols-2 gap-3">
                {devTools.map((tool, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <SkillCard name={tool.name} icon={tool.icon} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Backend & Cloud */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h3 variants={itemVariants} className="text-white font-semibold mb-2">UI/UX Design Tools</motion.h3>
              <motion.p variants={itemVariants} className="text-gray-500 text-sm mb-4">
                Tools for wireframing, prototyping, and user interface design
              </motion.p>
              <motion.div variants={containerVariants} className="grid grid-cols-2 gap-3">
                {backendCloud.map((tech, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <SkillCard name={tech.name} icon={tech.icon} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Professional Skills */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h3 variants={itemVariants} className="text-white font-semibold mb-2">
                Professional Skills
              </motion.h3>
              <motion.p variants={itemVariants} className="text-gray-500 text-sm mb-4">
                Soft skills and professional competencies that enhance technical
                work
              </motion.p>
              <motion.div variants={containerVariants} className="grid grid-cols-2 gap-3">
                {professionalSkills.map((skill, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <ProfessionalSkillCard skill={skill} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
