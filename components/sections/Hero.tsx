"use client";

import React from "react";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromTop } from "@/utils/motion";

const Hero = () => {
    return (
        <section className="relative flex flex-col justify-center min-h-[90vh] w-full z-20">
            <div className="flex flex-col gap-6 items-start justify-center w-full">

                <motion.div
                    variants={slideInFromTop}
                    initial="hidden"
                    animate="visible"
                    className="opacity-60"
                >
                    <span className="text-sm md:text-base font-medium uppercase tracking-widest text-muted">
                        Product Designer & Developer
                    </span>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col gap-2 w-full max-w-[900px]"
                >
                    <motion.h1
                        variants={slideInFromLeft(0.5)}
                        className="text-6xl md:text-8xl lg:text-[7rem] font-bold leading-[0.9] tracking-tighter text-foreground"
                    >
                        Bhavuk.
                    </motion.h1>
                    <motion.h2
                        variants={slideInFromLeft(0.7)}
                        className="text-4xl md:text-6xl font-light tracking-tighter text-muted mt-2"
                    >
                        Crafting digital <br className="hidden md:block" /> experiences that matter.
                    </motion.h2>
                </motion.div>

                <motion.div
                    variants={slideInFromLeft(0.9)}
                    initial="hidden"
                    animate="visible"
                    className="max-w-2xl mt-8"
                >
                    <p className="text-lg md:text-xl text-muted leading-relaxed font-light text-balance">
                        I build brands, websites, and products with a focus on motion, interaction, and simplicity.
                        Currently enhancing the web at <span className="text-foreground font-medium">Stealth Startup</span>.
                    </p>
                </motion.div>

            </div>

            {/* Minimal Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-0 w-full flex justify-start"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-foreground/50 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
