"use client";

import React from "react";
import { motion } from "framer-motion";

interface LayoutProps {
    children: React.ReactNode;
    className?: string;
}

const Layout = ({ children, className = "" }: LayoutProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={`w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Layout;
