"use client";
import React from "react";
import { motion } from "framer-motion";
const About = () => {
  return (
    <motion.section
      id="about"
      className="py-20 bg-gray-100 bg-gray-900 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl font-semibold  mb-10 text-gray-900 text-white tracking-wide"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          A little bit about me 🚀
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-6  "
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div>
            <p className="text-lg text-gray-400 mt-3 font-[Inter]">
              I started out building web and mobile interfaces, and over time my
              work grew to include backend services and AI features. Today, I
              build tools that help teams make sense of complex systems. My
              strength is taking a workflow with a lot of moving parts and
              figuring out what people need to see, what they need to do next,
              and how to make both clear.
            </p>
            <p className="text-lg text-gray-400 mt-3 font-[Inter]">
              I&apos;m most excited about work where small design and engineering
              decisions make someone&apos;s day easier. I&apos;m looking for a
              hands-on software engineering role where I can work closely with
              design and product, build features from idea to release, and
              explore where AI can help people get things done.
            </p>
            <p className="text-lg text-gray-400 mt-3 font-[Inter]">
              I earned my master&apos;s in computer science from the{" "}
              <a
                href="https://www.uta.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-red-400 underline"
              >
                University of Texas at Arlington
              </a>
              .
            </p>
          </motion.div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-3">
              {[
                "DSPy",
                "FastAPI",
                "MCP Servers",
                "React",
                "JavaScript",
                "Semantic HTML",
                "TypeScript",
                "Next.js",
                "Python",
                "PydanticAI",
                "NestJS",
                "REST APIs",
                "TanStack Router",
                "TanStack Query",
                "Mantine",
                "Tailwind CSS",
                "Jest",
                "Cypress",
                "Docker",
                "Neo4j",
                "Redis",
                "Git",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
