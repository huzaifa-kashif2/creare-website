"use client";

import { AnimatePresence, motion, Variants } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";

interface SubItem {
  href: string;
  label: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: SubItem[];
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Automatically lock body scroll when mobile menu is open for a premium application feel
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navItems: NavItem[] = [
    { href: "/", label: "Home" },
    { href: "/capabilities", label: "Our Capabilities" },
    {
      label: "Solutions",
      dropdown: [
        { href: "/solutions/digital", label: "Biz Strategy" },
        { href: "/solutions/automation", label: "Digital Growth" },
        { href: "/solutions/analytics", label: "E-Commerce Boost" },
        { href: "/solutions/performance", label: "Ops Excellence" },
        { href: "/solutions/startup", label: "Startup Hub" },
        { href: "/solutions/healthcare", label: "Health Tech" },
      ],
    },
    {
      label: "Industries",
      dropdown: [
        { href: "/industries/healthcare", label: "Healthcare" },
        { href: "/industries/finance", label: "Tech & Startups" },
        { href: "/industries/retail", label: "Agri & Tourism" },
        { href: "/industries/fashion", label: "Fashion & Retail" },
      ],
    },
    { href: "/careers", label: "Careers" },
  ];

  // Explicitly typed as Variants
  const headerVariants: Variants = {
    transparent: { 
      backgroundColor: "rgba(6, 27, 49, 0)", 
      backdropFilter: "blur(0px)",
      boxShadow: "none",
      paddingTop: "24px",
      paddingBottom: "24px"
    },
    solid: {
      backgroundColor: "rgba(6, 27, 49, 0.95)",
      backdropFilter: "blur(12px)",
      boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 1px 0px 0px rgba(255, 255, 255, 0.05)",
      paddingTop: "16px",
      paddingBottom: "16px"
    },
  };

  // Explicitly typed as Variants
  const dropdownVariants: Variants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 24 } 
    },
  };

  // Explicitly typed as Variants
  const mobileMenuVariants: Variants = {
    hidden: { opacity: 0, x: "100%" },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "tween", duration: 0.35, ease: "easeOut", staggerChildren: 0.05, delayChildren: 0.1 } 
    },
    exit: { 
      opacity: 0, 
      x: "100%", 
      transition: { type: "tween", duration: 0.25, ease: "easeIn" } 
    }
  };

  // Explicitly typed as Variants
  const mobileChildVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.header
      initial="transparent"
      animate={scrolled ? "solid" : "transparent"}
      variants={headerVariants}
      className="fixed top-0 left-0 right-0 z-50 flex flex-col justify-center transition-all duration-300"
    >
      <div className="w-full flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-12 xl:px-24">
        {/* Logo */}
        <Link href="/" className="flex items-center group relative z-50">
          <motion.img
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            src="/logo.png"
            alt="Create Business Consulting & Services"
            className="w-24 sm:w-24 md:w-28 lg:w-28 object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center space-x-8 xl:space-x-10 relative">
          {navItems.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className="relative py-2"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="flex items-center gap-1.5 cursor-pointer text-white/90 hover:text-[#F5B800] transition-colors duration-200">
                  <span className="text-[15px] xl:text-[17px] font-medium tracking-wide">
                    {item.label}
                  </span>
                  <motion.span
                    animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                  >
                    <FiChevronDown size={16} />
                  </motion.span>
                </div>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === item.label && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      className="absolute left-0 mt-4 bg-[#061B31]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] py-2.5 w-60 overflow-hidden"
                    >
                      {item.dropdown.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-5 py-2.5 text-[14px] transition-all duration-200 relative group/item ${
                              isSubActive ? "text-[#F5B800] font-semibold" : "text-white/80"
                            } hover:text-black`}
                          >
                            <span className="relative z-10 transition-colors duration-200">{sub.label}</span>
                            <motion.div 
                              className="absolute inset-0 bg-[#F5B800] z-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-150"
                              initial={false}
                            />
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href || "/"}
                className={`relative py-2 text-[15px] xl:text-[17px] font-medium tracking-wide transition-colors duration-200 ${
                  pathname === item.href ? "text-[#F5B800]" : "text-white/90 hover:text-[#F5B800]"
                }`}
              >
                <span>{item.label}</span>
                {pathname === item.href && (
                  <motion.span 
                    layoutId="desktopActiveUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F5B800] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            )
          )}

          {/* Contact Us Button */}
          <motion.div
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Link
              href="/contact-us"
              className="inline-block px-7 py-2.5 rounded-full bg-[#041424]/80 text-white text-[15px] font-medium tracking-wide hover:bg-[#F5B800] hover:text-black transition-colors duration-300 border border-white/10"
              style={{
                backdropFilter: "blur(30px)",
                WebkitBackdropFilter: "blur(30px)",
                boxShadow: `
                  0px 0.5px 0px 0px #FFFFFF40 inset,
                  0px -2px 40px 0px #BB9BFF15,
                  0px -2px 10px 0px #E9DFFF20
                `,
              }}
            >
              Contact Us
            </Link>
          </motion.div>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <motion.button
          className="xl:hidden relative z-50 p-2 text-white/90 hover:text-[#F5B800] focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle navigation menu"
        >
          <AnimatePresence mode="wait">
            {isMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <FiX size={26} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -45, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <FiMenu size={26} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Full-screen Navigation Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 xl:hidden bg-[#061B31] text-white z-40 flex flex-col pt-28 px-6 pb-10 overflow-y-auto"
          >
            <div className="flex flex-col space-y-4 w-full max-w-md mx-auto">
              {navItems.map((item) =>
                item.dropdown ? (
                  <motion.div 
                    variants={mobileChildVariants}
                    key={item.label} 
                    className="border-b border-white/5 pb-2"
                  >
                    <button
                      className="flex justify-between items-center w-full text-left font-medium text-[17px] py-2 text-white/90 hover:text-[#F5B800] transition-colors"
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.label ? null : item.label
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <motion.span
                        animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-white/60"
                      >
                        <FiChevronDown size={18} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {activeDropdown === item.label && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1, transition: { height: { duration: 0.25 }, opacity: { duration: 0.2 } } }}
                          exit={{ height: 0, opacity: 0, transition: { height: { duration: 0.2 }, opacity: { duration: 0.15 } } }}
                          className="pl-4 mt-1 space-y-1 overflow-hidden"
                        >
                          {item.dropdown.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={`block text-[15px] py-2 transition-colors border-l border-white/10 pl-3 ${
                                  isSubActive ? "text-[#F5B800] font-medium border-[#F5B800]" : "text-white/60 hover:text-[#F5B800]"
                                }`}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div key={item.href} variants={mobileChildVariants}>
                    <Link
                      href={item.href || "/"}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block text-[17px] font-medium py-2 text-b-border border-b border-white/5 hover:text-[#F5B800] transition-colors ${
                        pathname === item.href ? "text-[#F5B800]" : "text-white/90"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              )}

              {/* Mobile Contact Button Area */}
              <motion.div variants={mobileChildVariants} className="pt-6">
                <Link
                  href="/contact-us"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full py-3.5 text-center bg-[#F5B800] text-black rounded-full font-semibold text-[16px] shadow-lg shadow-[#F5B800]/10 active:scale-[0.99] transition-transform duration-100"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}