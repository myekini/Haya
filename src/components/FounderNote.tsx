"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { useRef } from "react";

export default function FounderNote() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 px-6 bg-neutral-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-200/50 to-neutral-100/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-12"
        >
          {/* Enhanced Founder Portrait */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-background shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/founder-avatar.jpg"
                alt="Hidayat Yekini, Founder"
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
                sizes="128px"
              />
            </motion.div>
          </motion.div>

          {/* Enhanced Personal Note */}
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.blockquote className="font-serif text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed italic relative">
              <motion.span
                className="absolute -top-4 -left-4 text-6xl text-muted-foreground/30 font-serif"
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
                }
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                "
              </motion.span>

              <motion.span
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                I created HAYÁ because I believe the clothes we wear should be
                as intelligent, versatile, and resilient as we are. This is more
                than a brand; it's a new uniform for the lives we lead. I can't
                wait to share it with you.
              </motion.span>

              <motion.span
                className="absolute -bottom-4 -right-4 text-6xl text-muted-foreground/30 font-serif"
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
                }
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                "
              </motion.span>
            </motion.blockquote>
          </motion.div>

          {/* Enhanced Signature */}
          <motion.div
            className="pt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.p className="font-sans text-sm text-muted-foreground tracking-wide">
              – Hidayat Yekini, Founder
            </motion.p>
          </motion.div>

          {/* Enhanced Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex justify-center space-x-8 pt-12"
          >
            {[
              {
                icon: Instagram,
                href: "https://instagram.com/haya",
                label: "Instagram",
              },
              {
                icon: Linkedin,
                href: "https://linkedin.com/company/haya",
                label: "LinkedIn",
              },
              { icon: Mail, href: "mailto:hello@haya.com", label: "Email" },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                whileHover={{
                  scale: 1.1,
                  y: -2,
                }}
                whileTap={{ scale: 0.95 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group text-muted-foreground hover:text-foreground transition-colors duration-300 p-3 rounded-full hover:bg-accent/10"
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 1.6 + index * 0.1 }}
              >
                <social.icon size={24} />

                {/* Tooltip */}
                <motion.div
                  className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
                  initial={{ opacity: 0, y: 5 }}
                  whileHover={{ opacity: 1, y: 0 }}
                >
                  {social.label}
                </motion.div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
