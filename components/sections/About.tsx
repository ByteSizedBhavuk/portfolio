"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/motion";

const About = () => {
    return (
        <section className="w-full py-32 z-20">
            <div className="flex flex-col md:flex-row gap-16 md:gap-32">
                {/* Left Column - Sticky Title usually, but for now scrolling */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp()}
                    className="w-full md:w-1/3"
                >
                    <h2 className="text-sm font-medium uppercase tracking-widest text-muted">About</h2>
                    <div className="h-[1px] w-full bg-border/50 mt-4 mb-4"></div>
                    <span className="text-8xl md:text-9xl font-bold opacity-5 text-balance">
                        &
                    </span>
                </motion.div>

                {/* Right Column - Content */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp(0.2)}
                    className="w-full md:w-2/3 flex flex-col gap-10"
                >
                    <h3 className="text-4xl md:text-5xl font-light leading-tight text-foreground text-balance">
                        I believe in design that dissolves friction and amplifies human potential.
                    </h3>

                    <div className="flex flex-col gap-6 text-lg md:text-xl text-muted leading-relaxed font-light">
                        <p>
                            My journey started with a fascination for how things work, which evolved into a passion for how things
                            <span className="text-foreground italic"> feel</span>.
                        </p>
                        <p>
                            With over 5 years of experience in product design and frontend development, I bridge the gap between aesthetic excellence and technical feasibility. I don't just design interfaces; I craft systems that scale and experiences that resonate.
                        </p>
                        <p>
                            When I'm not pushing pixels or writing code, you can find me exploring minimalism in architecture, collecting vintage vinyl, or decoding complex problems into simple solutions.
                        </p>
                    </div>

                    <div className="mt-8 flex gap-20">
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-medium uppercase tracking-widest text-muted">Location</span>
                            <span className="text-lg text-foreground">San Francisco, CA</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-medium uppercase tracking-widest text-muted">Focus</span>
                            <span className="text-lg text-foreground">Product & Brand</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
