"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const Header = () => {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-transparent"
        >
            <div className="text-xl font-bold tracking-tight text-foreground cursor-pointer">
                Bhavuk.
            </div>

            <nav className="hidden md:flex gap-8 items-center text-sm font-medium text-muted">
                <a href="#" className="hover:text-foreground transition-colors">Work</a>
                <a href="#" className="hover:text-foreground transition-colors">About</a>
                <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </nav>

            <div className="md:hidden text-foreground">
                {/* Mobile Menu Icon Placeholder */}
                <div className="w-6 h-0.5 bg-foreground mb-1.5"></div>
                <div className="w-6 h-0.5 bg-foreground"></div>
            </div>
        </motion.header>
    );
};

export default Header;
