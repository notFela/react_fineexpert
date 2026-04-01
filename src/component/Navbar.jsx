import { Calculator, Menu, X } from "lucide-react";
import React, { useState, useEffect } from "react";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-50 ${scrolled
                ? "bg-white shadow-md text-blue-900"
                : "bg-transparent text-white"
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center px-6 py-4">

                {/* Logo */}
                <div className="flex items-center gap-2 font-semibold text-lg">
                    <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center text-white">
                        <Calculator size={18} />
                    </div>
                    FinExpert
                </div>

                <div className="flex-1"></div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm mr-6">
                    <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
                    <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
                    <a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a>
                    <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
                </nav>

                {/* CTA Button */}
                <div className="flex items-center gap-4">
                    <button
                        className={`hidden md:block px-4 py-2 rounded-md text-sm font-medium transition-colors ${scrolled
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-white text-blue-900 hover:bg-gray-100"
                            }`}
                    >
                        Get Started
                    </button>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden"
                    >
                        {open ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className={`md:hidden px-6 pb-4 ${scrolled ? "bg-white text-blue-900" : "bg-blue-900/90 text-white"}`}>
                    <ul className="flex flex-col gap-4 text-sm">
                        <li><a href="#services">Services</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                    <button className="mt-4 w-full bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700">
                        Get Started
                    </button>
                </div>
            )}
        </header>
    );
};

export default Navbar;