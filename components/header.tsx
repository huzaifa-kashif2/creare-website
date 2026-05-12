"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";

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

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/capabilities", label: "Our Capabilities" },
 {
  label: "Solutions",
  dropdown: [
    {
      href: "/solutions/digital",
      label: "Biz Strategy",
    },
    {
      href: "/solutions/automation",
      label: "Digital Growth",
    },
    {
      href: "/solutions/analytics",
      label: "E-Commerce Boost",
    },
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

  const navLinkClass = (href?: string) =>
    `transition-colors text-[15px] xl:text-[18px] ${
      href && pathname === href
        ? "font-semibold text-[#F5B800]"
        : "text-white font-medium"
    } hover:text-[#F5B800]`;

  const headerVariants = {
    transparent: { backgroundColor: "rgba(0, 0, 0, 0)", boxShadow: "none" },
    solid: {
      backgroundColor: "rgb(6 27 49)",
      boxShadow:
        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    },
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  };

 return (
  <motion.header
    initial="transparent"
    animate={scrolled ? "solid" : "transparent"}
    variants={headerVariants}
    transition={{ duration: 0.4 }}
    className="fixed top-0 left-0 right-0 z-50 flex flex-col justify-center bg-[#061B31]"
  >
    <div className="w-full flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-15 xl:px-25 py-6">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <img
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
              className="relative group"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer text-white hover:text-[#F5B800] transition">
                <span className="text-[15px] xl:text-[18px] font-medium">
                  {item.label}
                </span>
                <motion.span
                  animate={{
                    rotate: activeDropdown === item.label ? 180 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <FiChevronDown size={18} />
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
                    className="absolute left-0 mt-3 bg-[#061B31] border border-white/10 rounded-lg shadow-lg py-3 w-56"
                  >
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2 text-white hover:bg-[#F5B800] hover:text-black transition-all duration-200"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              key={item.href}
              href={item.href!}
              className={navLinkClass(item.href)}
            >
              {item.label}
            </Link>
          )
        )}

        <Link
          href="/contact-us"
          className="px-6 py-2 rounded-full bg-[#041424] text-white text-[16px] hover:bg-[#F5B800] hover:text-black transition-all duration-300"
          style={{
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
                boxShadow: `
      0px 0.5px 0px 0px #FFFFFF80 inset,
      0px -2px 40px 0px #BB9BFF26,
      0px -2px 10px 0px #E9DFFF4D
    `,

            
          }}
        >
          Contact Us
        </Link>
      </nav>

      {/* Mobile Menu Button */}
      <motion.button
        className="xl:hidden transition-colors text-white"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isMenuOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <FiX size={28} />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <FiMenu size={28} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>

    {/* ✅ Mobile Menu Drawer */}
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="xl:hidden flex flex-col bg-[#061B31] text-white px-6 pb-6 space-y-3"
        >
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="border-b border-white/10 pb-2">
                <button
                  className="flex justify-between items-center w-full text-left font-medium text-[16px]"
                  onClick={() =>
                    setActiveDropdown(
                      activeDropdown === item.label ? null : item.label
                    )
                  }
                >
                  {item.label}
                  <motion.span
                    animate={{
                      rotate: activeDropdown === item.label ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <FiChevronDown size={18} />
                  </motion.span>
                </button>

                {activeDropdown === item.label && (
                  <div className="pl-4 mt-2 space-y-1">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="block text-sm py-1 hover:text-[#F5B800]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                onClick={() => setIsMenuOpen(false)}
                className="block text-[16px] py-2 hover:text-[#F5B800]"
              >
                {item.label}
              </Link>
            )
          )}

          <Link
            href="/contact-us"
            onClick={() => setIsMenuOpen(false)}
            className="block mt-4 px-4 py-2 text-center bg-[#F5B800] text-black rounded-full font-medium"
          >
            Contact Us
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.header>
);

}
