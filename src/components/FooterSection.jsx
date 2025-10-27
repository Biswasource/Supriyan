"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="relative w-full bg-neutral-950 text-white px-6 py-20">
      <div className="max-w-2xl mx-auto text-center">
        {/* Top Label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="px-4 py-1 rounded-full text-sm bg-neutral-900 border border-neutral-700"
        >
          Contact
        </motion.span>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold mt-4"
        >
          Get in Touch
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 mt-4 text-lg leading-relaxed"
        >
          Want to chat? Just shoot me a dm{" "}
          <a
            href="https://twitter.com/yourhandle"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            with a direct question on twitter
          </a>{" "}
          and I'll respond whenever I can.  
          <br /> I will ignore all soliciting.
        </motion.p>
      </div>
    </section>
  );
}
