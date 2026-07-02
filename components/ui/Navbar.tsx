"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Menu, X } from "lucide-react";
import { nav } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [muted, setMuted] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.map((n) => n.href.replace("#", ""));
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-5 z-50 flex justify-center px-4"
      >
        <motion.div
          animate={{
            scale: scrolled ? 0.98 : 1,
            y: scrolled ? -2 : 0,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "glass relative flex items-center gap-1 rounded-full pl-3 pr-2 py-1.5 shadow-pill",
            "min-w-[min(720px,92vw)]"
          )}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2 rounded-full px-3 py-2 text-[15px] font-semibold tracking-tight"
          >
            <span className="grid h-7 w-7 place-items-center rounded-md bg-[#0c0f1c] text-[10px] font-bold text-white">
              VN
            </span>
            <span className="hidden md:inline font-display">vishwas</span>
          </a>

          <div className="mx-1 hidden h-7 w-px bg-line-border md:block" />

          {/* Nav */}
          <nav className="hidden items-center md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-active={active === item.href}
                className={cn(
                  "nav-underline rounded-full px-4 py-2 text-[14px] text-ink-soft transition-colors",
                  active === item.href && "text-ink"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "unmute" : "mute"}
              className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-black/5"
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center rounded-full px-4 py-2 text-[14px] text-ink-soft transition-colors hover:bg-black/5"
            >
              Contact
            </a>
            <a
              href="#work"
              className="rounded-full bg-[#0c0f1c] px-5 py-2 text-[14px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.6)] transition-all hover:bg-[#1a1f33]"
            >
              Work
            </a>
            <button
              onClick={() => setOpen(true)}
              className="ml-1 grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-black/5 md:hidden"
              aria-label="menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-bg-primary/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-lg font-semibold">vishwas</span>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-white"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col items-start gap-2 px-6 pt-6">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-4xl font-medium tracking-tight"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
