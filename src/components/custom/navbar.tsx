"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";

import Link from "next/link";

import { useBreakpoint } from "@/hooks/useBreakPoint";
import { navLinks, type NavLink as NavLinkType } from "@/helpers/constants/nav_links";

import { cn } from "@/lib/utils";

const mobileItemVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 200, damping: 20 },
  },
};

const MobileNavItem = ({
  link,
  toggleParentMenu,
  isOpen,
  onToggle
}: {
  link: NavLinkType,
  toggleParentMenu: () => void,
  isOpen: boolean,
  onToggle: () => void
}) => {
  const hasChildren = link.children && link.children.length > 0;

  const handleClick = (e: React.MouseEvent) => {
    if (hasChildren) {
      e.preventDefault();
      onToggle();
    } else {
      toggleParentMenu();
    }
  };

  return (
    <motion.div variants={mobileItemVariants}>
      <div
        onClick={handleClick}
        className="flex items-center justify-between space-x-3 p-4 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
            <link.icon className="w-4 h-4 text-white" />
          </div>
          <span className="text-white/90 font-medium group-hover:text-white text-base">
            {hasChildren ? link.name : <Link href={link.href} onClick={(e) => e.stopPropagation()}>{link.name}</Link>}
          </span>
        </div>
        {hasChildren && (
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronDown className="w-4 h-4 text-white/70" />
          </motion.div>
        )}
      </div>
      <AnimatePresence>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pl-10 pr-4 pb-2 space-y-1"
          >
            {link.children?.map(child => (
              <Link
                key={child.name}
                href={child.href}
                onClick={toggleParentMenu}
                className="block p-3 rounded-lg hover:bg-white/10 text-white/80 hover:text-white"
              >
                {child.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


const AnimatedNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const breakpoint = useBreakpoint();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  const handleMobileMenuToggle = (name: string) => {
    setOpenMobileMenu(prev => (prev === name ? null : name));
  };

  const [backdropPosition, setBackdropPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
    height: 0,
  });

  // Scroll and cookie detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    const checkCookie = () => {
      const cookieName = "authToken";
      const hasCookie = document.cookie.split(';').some(c => c.trim().startsWith(cookieName + '='));
      setIsLoggedIn(hasCookie);
    };

    window.addEventListener("scroll", handleScroll);
    checkCookie();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Animation variants
  const linkVariants = {
    hover: {
      scale: 1.05,
      transition: { type: "spring" as const, stiffness: 400, damping: 30 },
    },
  };

  const navbarVariants = {
    initial: {
      width: "auto",
      transition: { type: "spring" as const, stiffness: 100, damping: 25 },
    },
    expanded: {
      width: "100%",
      transition: { type: "spring" as const, stiffness: 100, damping: 25 },
    },
  };

  const mobileMenuVariants = {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 200,
        damping: 20,
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
    exit: {
      scale: 0,
      opacity: 0,
      transition: {
        type: "spring" as const,
        stiffness: 200,
        damping: 20,
      },
    },
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="sticky top-5 left-0 right-0 z-50">
        <div className="mx-auto">
          <motion.div
            variants={navbarVariants}
            animate={isScrolled ? "expanded" : "initial"}
            className={cn(
              "flex justify-between items-center h-16 rounded-full backdrop-blur-lg border-2 px-4 shadow-white/15 transition-all duration-300",
              isScrolled
                ? "px-6 border-white/20 shadow-xl/20"
                : "lg:border-none lg:backdrop-blur-none"
            )}
          >
            <motion.div
              className="flex-shrink-0"
              animate={{
                opacity: breakpoint === "desktop" ? (isScrolled ? 1 : 1) : 1,
                scale: breakpoint === "desktop" ? (isScrolled ? 0.8 : 1) : 1,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <Link href={"/"} className="flex-shrink-0">
                <img
                  src="/images/logo3.png"
                  alt="ProJournX Logo"
                  className="w-32 md:w-40 lg:w-44 xl:w-48"
                />
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              className={cn(
                "hidden lg:flex items-center relative p-1",
                !isScrolled ? "backdrop-blur-lg border-white/10 border-2 rounded-full shadow-xl/20 shadow-white/15" : "backdrop-blur-none border-0 bg-transparent",
              )}
              animate={{
                scale: isScrolled ? 0.98 : 1,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                setBackdropPosition(prev => ({ ...prev, opacity: 0 }));
              }}
            >
              <motion.div
                animate={backdropPosition}
                className="absolute z-0 rounded-full h-9 bg-primary/20"
              />
              {navLinks.map((link, index) => {
                const ref = useRef<HTMLDivElement>(null);
                const hasChildren = link.children && link.children.length > 0;

                return (
                  <motion.div
                    ref={ref}
                    key={link.name}
                    variants={linkVariants}
                    className="transition-colors duration-200 px-4 py-2 rounded-md text-sm font-medium relative min-w-min text-white/90 hover:text-white cursor-pointer"
                    onMouseEnter={() => {
                      if (!ref.current) return;
                      const data = ref.current.getBoundingClientRect();
                      setBackdropPosition({
                        left: ref.current.offsetLeft,
                        width: data.width,
                        opacity: 1,
                        height: data.height,
                      });
                      setHoveredIndex(index);
                    }}
                  >
                    <motion.span className="relative z-10 flex items-center gap-1">
                      {link.href === "#" ? link.name : <Link href={link.href}>{link.name}</Link>}
                      {hasChildren && <ChevronDown className="w-3 h-3" />}
                    </motion.span>

                    {hasChildren && hoveredIndex === index && (
                      <AnimatePresence>
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 15 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48"
                        >
                          <div className="p-1 rounded-xl bg-black/80 backdrop-blur-xl border border-white/20 shadow-2xl">
                            {link.children?.map(child => (
                              <Link
                                key={child.name}
                                href={child.href}
                                className="block px-4 py-2 text-sm rounded-lg text-white/80 hover:text-white hover:bg-white/10"
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Right Side Actions - Desktop */}
            <motion.div
              className="hidden lg:flex items-center space-x-4"
              animate={{
                opacity: isScrolled ? 1 : 1,
                scale: isScrolled ? 0.9 : 1,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {isLoggedIn ? (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Button asChild className="bg-primary rounded-4xl text-white cursor-pointer">
                    <a href="https://app.projournx.com">Go to Dashboard</a>
                  </Button>
                </motion.div>
              ) : (
                <div className="hidden md:flex items-center space-x-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant="ghost"
                      className="text-glass-text hover:text-white hover:bg-white/10 rounded-4xl cursor-pointer"
                      onClick={() => window.location.href = 'https://app.projournx.com/login'}
                    >
                      Login
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button onClick={() => window.location.href = 'https://app.projournx.com/signup'} className="bg-primary rounded-4xl text-white cursor-pointer">
                      Get Started
                    </Button>
                  </motion.div>
                </div>
              )}
            </motion.div>

            {/* Mobile Hamburger Menu */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMenu}
                className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-full"
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-6 w-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-6 w-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </motion.div>
        </div>
      </nav>

      {/* Side Navigation from Left */}
      <AnimatePresence>
        {isMenuOpen && (breakpoint === "mobile" || breakpoint === "tablet") && (
          <>
            {/* Invisible Clickable Area (no visual backdrop) */}
            <div className="fixed inset-0 z-40" onClick={toggleMenu} />

            {/* Right Side Navigation Panel */}
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-22 right-6 bottom-4 w-80 z-50 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden max-h-max"
              style={{ transformOrigin: "top right" }}
            >
              <div className="p-6 flex flex-col">
                {/* Navigation Items - Single Column */}
                <div className="flex-1 space-y-2 mb-6">
                  {navLinks.map((link) => (
                    <MobileNavItem
                      key={link.name}
                      link={link}
                      toggleParentMenu={toggleMenu}
                      isOpen={openMobileMenu === link.name}
                      onToggle={() => handleMobileMenuToggle(link.name)}
                    />
                  ))}
                </div>

                {/* Action Buttons at Bottom */}
                <div className="space-y-3 pt-4 border-t border-white/20">
                  {isLoggedIn ? (
                    <motion.div variants={mobileItemVariants}>
                      <Button
                        asChild
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl py-3 text-sm font-medium"
                        onClick={toggleMenu}
                      >
                        <a href="https://app.projournx.com">Go to Dashboard</a>
                      </Button>
                    </motion.div>
                  ) : (
                    <>
                      <motion.div variants={mobileItemVariants}>
                        <Button
                          variant="outline"
                          className="w-full border-white/20 bg-transparent text-white/80 hover:bg-white/10 hover:text-white rounded-xl py-3 text-sm font-medium"
                          onClick={toggleMenu}
                        >
                          Login
                        </Button>
                      </motion.div>
                      <motion.div variants={mobileItemVariants}>
                        <Button
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl py-3 text-sm font-medium"
                          onClick={toggleMenu}
                        >
                          Get Started
                        </Button>
                      </motion.div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AnimatedNavbar;
