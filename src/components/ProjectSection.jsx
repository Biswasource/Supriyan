"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaGlobe, FaGithub } from "react-icons/fa6";

const projects = [
  {
    title: "Chat Collect",
    date: "Jan 2024 - Feb 2024",
    description:
      "With the release of the OpenAI GPT Store, I decided to build a SaaS which allows users to collect email addresses from their GPT users. This is a great way to build an audience and monetize your GPT API usage.",
    image:
      "https://i.ibb.co/dKcdz3f/project1.png", // replace with your own screenshot
    tags: [
      "Next.js",
      "Typescript",
      "PostgreSQL",
      "Prisma",
      "TailwindCSS",
      "Stripe",
      "Shadcn UI",
      "Magic UI",
    ],
    links: [
      { icon: <FaGlobe />, label: "Website", href: "#" },
    ],
  },
  {
    title: "Magic UI",
    date: "June 2023 - Present",
    description:
      "Designed, developed and sold animated UI components for developers.",
    image:
      "https://i.ibb.co/W2CnFhX/project2.png", // replace with your own screenshot
    tags: [
      "Next.js",
      "Typescript",
      "PostgreSQL",
      "Prisma",
      "TailwindCSS",
      "Stripe",
      "Shadcn UI",
      "Magic UI",
    ],
    links: [
      { icon: <FaGlobe />, label: "Website", href: "#" },
      { icon: <FaGithub />, label: "Source", href: "#" },
    ],
  },

  {
    title: "Chat Collect",
    date: "Jan 2024 - Feb 2024",
    description:
      "With the release of the OpenAI GPT Store, I decided to build a SaaS which allows users to collect email addresses from their GPT users. This is a great way to build an audience and monetize your GPT API usage.",
    image:
      "https://i.ibb.co/dKcdz3f/project1.png", // replace with your own screenshot
    tags: [
      "Next.js",
      "Typescript",
      "PostgreSQL",
      "Prisma",
      "TailwindCSS",
      "Stripe",
      "Shadcn UI",
      "Magic UI",
    ],
    links: [
      { icon: <FaGlobe />, label: "Website", href: "#" },
    ],
  },

  {
    title: "Chat Collect",
    date: "Jan 2024 - Feb 2024",
    description:
      "With the release of the OpenAI GPT Store, I decided to build a SaaS which allows users to collect email addresses from their GPT users. This is a great way to build an audience and monetize your GPT API usage.",
    image:
      "https://i.ibb.co/dKcdz3f/project1.png", // replace with your own screenshot
    tags: [
      "Next.js",
      "Typescript",
      "PostgreSQL",
      "Prisma",
      "TailwindCSS",
      "Stripe",
      "Shadcn UI",
      "Magic UI",
    ],
    links: [
      { icon: <FaGlobe />, label: "Website", href: "#" },
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section className="relative w-full bg-neutral-950 text-white px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="px-4 py-1 rounded-full text-sm bg-neutral-900 border border-neutral-700"
        >
          My Projects
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold mt-4"
        >
          Check out my latest work
        </motion.h2>

        <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
          I've worked on a variety of projects, from simple websites to complex
          web applications. Here are a few of my favorites.
        </p>
      </div>

      {/* Project Cards */}
      <div className="mt-10 grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-md flex flex-col"
          >
            {/* Image */}
            <div className="relative w-full h-42 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="text-sm text-gray-400">{project.date}</p>

              <p className="text-gray-300 text-sm mt-3 flex-1">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs rounded-full bg-neutral-800 border border-neutral-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-5">
                {project.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-full hover:bg-neutral-700 transition-colors"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
