"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTwitter,
  FaGithub,
  FaLinkedin,
  FaXing,
  FaDiscord,
} from "react-icons/fa6";

const skills = [
  "React",
  "Next.js",
  "Typescript",
  "Node.js",
  "Python",
  "Go",
  "Postgres",
  "Docker",
  "Kubernetes",
  "Java",
  "C++",
];

const education = [
  {
    school: "Stanford University",
    degree: "B.S. Computer Science & Business",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Stanford_University_seal_2003.svg",
    date: "2015 - 2019",
    description: `During my time at Stanford, I pursued a double major in 
    Computer Science and Business. I focused on software engineering, data 
    structures, and algorithms, while also studying entrepreneurship and 
    finance.`,
  },
  {
    school: "Harvard Business School",
    degree: "MBA, Strategy & Technology Management",
    logo: "https://upload.wikimedia.org/wikipedia/en/2/29/Harvard_shield_wreath.svg",
    date: "2020 - 2022",
    description: `At HBS, I focused on strategy, innovation, and technology 
    management. I specialized in product development, startup scaling, and 
    leadership in high-growth companies. I collaborated with classmates on 
    real-world case studies, solving problems faced by global corporations.`,
  },
];

export default function PortfolioSection() {
  return (
    <section className="relative min-h-screen w-full bg-neutral-950 text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl font-bold"
          >
            Hi, I'm Supriyan Das{" "}
            <motion.span
              className="inline-block"
              animate={{ rotate: [0, 20, -10, 20, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              👋
            </motion.span>
          </motion.h1>
          <motion.img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0VVhoZTpShfWZI5LXDpMvGcfiK4Ta8nd5tA&s"
            alt="profile"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="w-20 h-20 rounded-full object-cover"
          />
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-lg text-gray-300 mt-4"
        >
          Python Developer passionate about building scalable applications,
          automating workflows, and solving real-world problems with clean code.
        </motion.p>

        {/* About */}
        <div className="mt-10">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-xl font-semibold mb-2"
          >
            About
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-gray-400 leading-relaxed"
          >
            I’ve been passionate about Python since the early days of my coding
            journey. Over the years, I’ve worked on{" "}
            <span className="font-semibold text-white">
              backend systems, data pipelines, and automation tools
            </span>{" "}
            that streamline real-world workflows. I enjoy experimenting with{" "}
            <span className="font-semibold text-white">
              machine learning, APIs, and open-source projects
            </span>{" "}
            while constantly exploring new ways to apply Python across different
            domains. Recently, I’ve been diving deeper into{" "}
            <a href="#" className="underline text-blue-400 hover:text-blue-300">
              AI-driven applications
            </a>{" "}
            and building scalable solutions for developers and businesses.
          </motion.p>
        </div>

        {/* Education */}
        <div className="mt-14">
          <h2 className="text-xl font-semibold mb-6">Education</h2>
          <div className="space-y-10">
            <AnimatePresence>
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ delay: i * 0.3 }}
                  viewport={{ once: true }}
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={edu.logo}
                        alt={edu.school}
                        className="w-9 h-9 rounded-full object-contain"
                      />
                      <div>
                        <h3 className="text-base font-medium">{edu.school}</h3>
                        <p className="text-gray-400 text-sm">{edu.degree}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm">{edu.date}</p>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm whitespace-pre-line">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Fixed bottom social icons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="fixed bottom-5 left-1/2 transform -translate-x-1/2 flex gap-6 text-gray-400 bg-neutral-900 px-6 py-3 rounded-full shadow-lg"
      >
        <FaGithub className="w-5 h-5 hover:text-white cursor-pointer" />
        <FaTwitter className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
        <FaLinkedin className="w-5 h-5 hover:text-blue-500 cursor-pointer" />
        <FaDiscord className="w-5 h-5 hover:text-indigo-400 cursor-pointer" />
        <FaXing className="w-5 h-5 hover:text-green-400 cursor-pointer" />
      </motion.div>

      {/* Skills */}
      <section className="relative w-full bg-neutral-950 text-white px-6 py-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.08,
                  backgroundColor: "rgb(24,24,27)",
                }}
                className="px-4 py-2 rounded-full text-sm font-medium border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 transition-colors cursor-pointer shadow-md"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
