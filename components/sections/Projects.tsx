"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/motion";

const projects = [
    {
        title: "Lumina Interface",
        category: "Product Design",
        src: "/projects/glass.png",
        description: "A next-gen operating system interface focused on depth and clarity.",
    },
    {
        title: "Zenith Architecture",
        category: "Brand Identity",
        src: "/projects/arch.png",
        description: "Visual identity for a sustainable architecture firm in Kyoto.",
    },
    {
        title: "Cube Finance",
        category: "Web Development",
        src: "/projects/cubic.png",
        description: "DeFi platform dashboard with real-time 3D data visualization.",
    },
    {
        title: "Eos System",
        category: "Design System",
        src: "/projects/glass.png", // Reusing for demo balance
        description: "Comprehensive design language for enterprise applications.",
    },
];

const Projects = () => {
    return (
        <section className="w-full py-32 z-20">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="flex flex-col gap-10"
            >
                <motion.div variants={fadeInUp()} className="flex flex-col gap-4 mb-8">
                    <h2 className="text-sm font-medium uppercase tracking-widest text-muted">Selected Works</h2>
                    <div className="h-[1px] w-full bg-border/50"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp(index * 0.1)}
                            className="group cursor-pointer flex flex-col gap-6"
                        >
                            {/* Image Container */}
                            <div className="relative w-full aspect-[4/3] overflow-hidden bg-muted/10 rounded-sm">
                                <Image
                                    src={project.src}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 ease-out" />
                            </div>

                            {/* Text Content */}
                            <div className="flex flex-col gap-1">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="text-3xl font-medium tracking-tight text-foreground transition-colors duration-300">
                                        {project.title}
                                    </h3>
                                    <span className="text-sm text-foreground/50">{project.category}</span>
                                </div>
                                <p className="text-muted text-lg mt-2 line-clamp-2 md:w-[90%]">
                                    {project.description}
                                </p>

                                <div className="mt-4 flex items-center gap-2 text-foreground text-sm font-medium opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                    <span>View Case Study</span>
                                    <span className="text-lg">→</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
