import React, { useState, useEffect, useRef } from "react";
import { AiOutlineHome } from "react-icons/ai";
import { PiGraduationCap } from "react-icons/pi";
import { FaCode } from "react-icons/fa";
import { BsBriefcase, BsPerson } from "react-icons/bs";
import { GrProjects } from "react-icons/gr";
import { ImCamera } from "react-icons/im";

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [nav, setNav] = useState(false);
    const menuButtonRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!nav) return;
        const handleEscape = (e) => {
            if (e.key !== "Escape") return;
            setNav(false);
            menuButtonRef.current?.focus();
        };
        const desktopMenu = window.matchMedia("(min-width: 850px)");
        const handleWiden = () => setNav(false);
        window.addEventListener("keydown", handleEscape);
        desktopMenu.addEventListener("change", handleWiden);
        return () => {
            window.removeEventListener("keydown", handleEscape);
            desktopMenu.removeEventListener("change", handleWiden);
        };
    }, [nav]);

    const handleNav = () => {
        setNav(!nav);
    };

    const navLinks = [
        { id: "homepage", name: "Home", icon: AiOutlineHome },
        { id: "experience", name: "Experience", icon: BsBriefcase },
        { id: "projects", name: "Projects", icon: GrProjects },
        { id: "technologies", name: "Technologies", icon: FaCode },
        { id: "education", name: "Education", icon: PiGraduationCap },
        { id: "photography", name: "Photography", icon: ImCamera },
        { id: "about", name: "About", icon: BsPerson },
    ];

    const menuBar = `block h-0.5 w-6 duration-300 ${isScrolled || nav ? "bg-white" : "bg-gray-800"}`;

    return (
        <nav
            aria-label="Main"
            className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out ${isScrolled || nav
                ? "bg-black/80 backdrop-blur-md py-4 shadow-lg"
                : "bg-transparent py-6"
                }`}
        >
            <div className="flex justify-between min-[850px]:justify-center items-center px-4 w-full">
                {/* Mobile Hamburger Menu Icon */}
                <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={handleNav}
                    aria-label={nav ? "Close menu" : "Open menu"}
                    aria-expanded={nav}
                    className="min-[850px]:hidden z-[60] ml-auto -my-1.5 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                    <span className={`${menuBar} transition-transform ${nav ? "translate-y-2 rotate-45" : ""}`}></span>
                    <span className={`${menuBar} transition-opacity ${nav ? "opacity-0" : ""}`}></span>
                    <span className={`${menuBar} transition-transform ${nav ? "-translate-y-2 -rotate-45" : ""}`}></span>
                </button>

                {/* Desktop Menu */}
                <div className="hidden min-[850px]:flex justify-center items-center flex-wrap gap-4 min-[850px]:gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            className={`group flex items-center gap-1 text-sm min-[850px]:text-base font-medium transition-colors duration-200 ${isScrolled
                                ? "text-gray-200 hover:text-cyan-400"
                                : "text-gray-800 hover:text-black"
                                }`}
                        >
                            <span className="w-[10px] overflow-hidden inline-flex justify-start text-current opacity-70 group-hover:opacity-100 transition-opacity">
                                <link.icon size={20} />
                            </span>
                            <span>{link.name}</span>
                        </a>
                    ))}
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {nav ? (
                <div className="fixed top-0 left-0 w-full h-screen bg-black/90 backdrop-blur-xl flex flex-col justify-center items-center z-40 transition-opacity duration-300">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            onClick={() => setNav(false)}
                            className="w-[75%] flex justify-center items-center rounded-full shadow-lg bg-white/10 m-2 p-4 cursor-pointer hover:scale-105 transition-transform duration-200 text-gray-200 hover:text-cyan-400"
                        >
                            <link.icon size={20} />
                            <span className="pl-4 text-xl">{link.name}</span>
                        </a>
                    ))}
                </div>
            ) : null}
        </nav>
    );
};

export default Header;
