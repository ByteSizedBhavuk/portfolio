"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/motion";

const Contact = () => {
    return (
        <section className="w-full py-32 md:py-48 z-20">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp()}
                className="flex flex-col gap-10 items-start"
            >
                <h2 className="text-sm font-medium uppercase tracking-widest text-muted">Get in Touch</h2>

                <div className="flex flex-col gap-6">
                    <h3 className="text-6xl md:text-8xl font-bold tracking-tighter text-foreground leading-none">
                        Let's work together.
                    </h3>
                    <p className="text-xl md:text-2xl text-muted font-light max-w-2xl">
                        Interested in collaboration? Drop me a line and let's discuss your next big idea.
                    </p>
                </div>

                <motion.a
                    href="mailto:hello@bhavuk.design"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-8 px-8 py-4 bg-foreground text-background text-lg font-medium rounded-full transition-colors hover:bg-foreground/80"
                >
                    hello@bhavuk.design
                </motion.a>
            </motion.div>
        </section>
    );
};

export default Contact;
