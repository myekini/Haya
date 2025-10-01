"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="font-sans font-medium text-sm tracking-wide uppercase text-background/70 mb-4">
              Links
            </h3>
            <div className="space-y-3">
              <a
                href="/contact"
                className="block font-sans text-sm text-background/80 hover:text-background transition-colors duration-300"
              >
                Contact
              </a>
              <a
                href="/faq"
                className="block font-sans text-sm text-background/80 hover:text-background transition-colors duration-300"
              >
                FAQ
              </a>
              <a
                href="/our-story"
                className="block font-sans text-sm text-background/80 hover:text-background transition-colors duration-300"
              >
                Our Story
              </a>
              <a
                href="/shipping-returns"
                className="block font-sans text-sm text-background/80 hover:text-background transition-colors duration-300"
              >
                Shipping & Returns
              </a>
            </div>
          </motion.div>

          {/* Column 2: Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="font-sans font-medium text-sm tracking-wide uppercase text-background/70 mb-4">
              Connect
            </h3>
            <div className="space-y-4">
              <div className="flex space-x-4">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://instagram.com/haya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/80 hover:text-background transition-colors duration-300"
                >
                  <Instagram size={20} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://linkedin.com/company/haya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/80 hover:text-background transition-colors duration-300"
                >
                  <Linkedin size={20} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="mailto:hello@haya.com"
                  className="text-background/80 hover:text-background transition-colors duration-300"
                >
                  <Mail size={20} />
                </motion.a>
              </div>
              <a
                href="mailto:hello@haya.com"
                className="block font-sans text-sm text-background/80 hover:text-background transition-colors duration-300"
              >
                hello@haya.com
              </a>
            </div>
          </motion.div>

          {/* Column 3: Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="font-sans font-medium text-sm tracking-wide uppercase text-background/70 mb-4">
              Legal
            </h3>
            <div className="space-y-3">
              <p className="font-sans text-sm text-background/80">
                © 2025 HAYÁ. All Rights Reserved.
              </p>
              <a
                href="/privacy-policy"
                className="block font-sans text-sm text-background/80 hover:text-background transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-of-service"
                className="block font-sans text-sm text-background/80 hover:text-background transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Border */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
          className="border-t border-background/20 mt-12 pt-8 text-center"
        >
          <p className="font-sans text-xs text-background/60">
            Crafted with intention for the multi-dimensional woman.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
