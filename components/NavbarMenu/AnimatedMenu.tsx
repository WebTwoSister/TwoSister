"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { CgMenuRight } from "react-icons/cg";
import { IoClose } from "react-icons/io5";

import { navbarLinks } from "@/app/config";
import AppointmentButton from "../Appoinment_button";

export const AnimatedMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // Prevent body scrolling when menu is open
  useEffect(() => {
    if (!isOpen) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [isOpen]);

  return (
    <div id="mobile-menu" className="relative">
      {/* OPEN BUTTON \*/}
      <button
        onClick={toggleMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu-overlay"
        className={`transition-opacity ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <CgMenuRight size={32} />
      </button>

      {/* OVERLAY MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-overlay"
            key="menu"
            initial={{ clipPath: "circle(0px at 85% 5%)" }}
            animate={{ clipPath: "circle(200vmax at 85% 5%)" }}
            exit={{ clipPath: "circle(0px at 85% 5%)" }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="
  fixed inset-0 w-full h-dvh
  bg-[linear-gradient(45deg,#ffffff_0%,#ffffff_30%,#F88944_100%)]
  flex flex-col items-center z-50
  overflow-y-auto overflow-x-hidden overscroll-contain
"
          >
            {/* CLOSE BUTTON */}
            <motion.button
              onClick={toggleMenu}
              aria-label="Close menu"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="absolute top-5 right-5"
            >
              <IoClose size={32} />
            </motion.button>

            {/* MENU ITEMS */}
            <ul className="pt-24 w-full flex flex-col items-center text-[#96377F]">
              {navbarLinks.map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.4 + index * 0.1,
                  }}
                  className="text-2xl p-[clamp(0.4rem,2vw,1rem)] w-full text-center"
                >
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block w-full"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* APPOINTMENT BUTTON */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ delay: 1, duration: 0.3 }}
            >
              <AppointmentButton />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
