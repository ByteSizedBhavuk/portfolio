import React from "react";

const Footer = () => {
    return (
        <footer className="w-full py-10 px-6 md:px-12 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted">
            <div className="flex flex-col md:flex-row gap-2 md:gap-8 items-center">
                <span>© {new Date().getFullYear()} Bhavuk. All rights reserved.</span>
                <span className="hidden md:block text-border">|</span>
                <span>San Francisco, CA</span>
            </div>

            <div className="flex gap-6 font-medium">
                <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
                <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            </div>
        </footer>
    );
};

export default Footer;
