"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/motion";

const experience = [
    {
        year: "2024 - Present",
        role: "Senior Product Designer",
        company: "Stealth Startup",
        description: "Leading design system architecture and core product experience for an AI-driven analytics platform."
    },
    {
        year: "2022 - 2024",
        role: "Frontend Developer & Designer",
        company: "Lumina Corp",
        description: "Developed and designed high-performance web applications using Next.js and WebGL."
    },
    {
        year: "2020 - 2022",
        role: "UI/UX Designer",
        company: "Creative Studio",
        description: "Crafted digital brand identities for diverse clients across fashion, tech, and architecture."
    }
];

const Experience = () => {
    return (
        <section className="w-full py-32 z-20">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp()}
                className="mb-20"
            >
                <h2 className="text-sm font-medium uppercase tracking-widest text-muted">Experience</h2>
                <div className="h-[1px] w-full bg-border/50 mt-4"></div>
            </motion.div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-col"
            >
                {experience.map((item, index) => (
                    <motion.div
                        key={index}
                        variants={fadeInUp(index * 0.1)}
                        className="group flex flex-col md:flex-row gap-4 md:gap-0 border-b border-border/40 py-12 transition-colors duration-500 hover:border-foreground/20"
                    >
                        {/* Year */}
                        <div className="w-full md:w-1/4">
                            <span className="text-muted font-light group-hover:text-foreground transition-colors duration-300">
                                {item.year}
                            </span>
                        </div>

                        {/* Role & Company */}
                        <div className="w-full md:w-1/4 flex flex-col gap-1">
                            <h4 className="text-xl font-medium text-foreground">{item.role}</h4>
                            <span className="text-muted text-sm">{item.company}</span>
                        </div>

                        {/* Description */}
                        <div className="w-full md:w-1/2">
                            <p className="text-muted text-lg font-light leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                                {item.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Experience;
