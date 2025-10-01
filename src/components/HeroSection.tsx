"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsLoading(false);
    setEmail("");
    // You can add success state handling here
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-white to-gray-50 pt-16">
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(0,0,0)_1px,transparent_0)] bg-[length:20px_20px]" />
      </div>
      {/* Subtle Accent Gradient */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-black via-gray-400 to-black"></div>

      {/* Content Panel - Responsive */}
      <div className="absolute inset-0 flex flex-col md:flex-row">
        {/* Left Content Panel */}
        <div className="relative w-full md:w-[55%] h-full z-10 px-6 py-8 md:py-0">
          <div className="flex h-full items-center md:pl-6 lg:pl-12 xl:pl-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="max-w-2xl relative"
            >
            {/* Floating Elements */}
            <motion.div
              className="absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 bg-black/5 backdrop-blur-sm border border-black/10 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse" />
              <span className="font-sans text-sm font-medium text-black/80 tracking-wide">
                Made for Modern You
              </span>
            </motion.div>

            {/* Main Headline with Enhanced Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-sans text-6xl lg:text-7xl xl:text-8xl font-black text-black mb-6 leading-[0.9] tracking-tight"
            >
              <motion.span
                className="block bg-gradient-to-r from-black via-gray-900 to-black bg-clip-text text-transparent"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                Redefine
              </motion.span>
              <motion.span
                className="block text-gray-500 font-light"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                Your Style
              </motion.span>
            </motion.h1>

            {/* Enhanced Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-sans text-lg text-gray-700 leading-relaxed mb-10 max-w-xl font-light"
            >
              An exclusive collection inspired by iconic celebrities and leading
              luxury brands.
              <span className="text-black font-medium">
                {" "}
                Crafted for the discerning individual.
              </span>
              <span className="block mt-2 text-sm text-gray-600">Join our waitlist for early access.</span>
            </motion.p>

            {/* Enhanced CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="mb-8"
              >
              <Link
                href="#waitlist"
                className="group mt-6 inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full text-sm font-medium transition-all hover:bg-gray-800 hover:shadow-md"
              >
                Join the Waitlist{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Brand Logos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap items-center gap-8 mb-12"
            >
              <div className="text-gray-400 text-xs uppercase tracking-widest font-medium mb-2 w-full">Trusted by premium brands</div>
              <div className="flex flex-wrap items-center gap-12 opacity-40">
                {/* LV Logo */}
                <div className="text-gray-500 font-serif text-xl tracking-wider">LV</div>
                {/* Chanel Logo */}
                <div className="text-gray-500 font-serif text-xl">CC</div>
                {/* Dior Logo */}
                <div className="text-gray-500 font-serif text-xl tracking-wide">DIOR</div>
                {/* Zara Logo */}
                <div className="text-gray-500 font-sans text-lg tracking-widest">ZARA</div>
                {/* Gucci Logo */}
                <div className="text-gray-500 font-serif text-xl">GUCCI</div>
              </div>
            </motion.div>

            {/* Enhanced Waitlist Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative group">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl px-6 py-4 text-black placeholder-gray-500 focus:outline-none focus:border-black focus:bg-white transition-all duration-300 text-lg font-light"
                  />
                  <motion.div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10" />
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="bg-black text-white px-8 py-4 rounded-2xl font-medium hover:bg-gray-900 transition-all duration-300 disabled:opacity-50 text-lg shadow-lg hover:shadow-xl relative overflow-hidden group"
                  >
                    <span className="relative z-10">
                      {isLoading ? "Joining..." : "Join The List"}
                    </span>
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                </motion.div>
              </div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex items-center space-x-6 text-sm text-gray-500"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>No spam, ever</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>Early access</span>
                </div>
              </motion.div>
            </motion.form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right Video Background - Enhanced & Responsive */}
      <div className="relative md:absolute right-0 top-0 w-full md:w-[45%] h-[40vh] md:h-full z-0 order-first md:order-last">
        <div className="relative h-full w-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-label="Fashion collection showcase video"
            className="h-full w-full object-cover object-center"
          >
            <source src="/AI_Video_Generation_HAYÁ_Hero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Video Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/20 md:bg-gradient-to-t lg:bg-gradient-to-l" />

          {/* Floating Elements on Video */}
          <motion.div
            className="absolute top-20 right-20 w-3 h-3 bg-white/30 rounded-full"
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-32 right-16 w-2 h-2 bg-white/40 rounded-full"
            animate={{
              y: [0, -15, 0],
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </div>
      </div>

      {/* Modern Edge Accents */}
      <div className="absolute left-0 top-0 w-0.5 h-full bg-gradient-to-b from-transparent via-gray-300 to-transparent z-20" />
      <div className="absolute right-0 top-0 w-0.5 h-full bg-gradient-to-b from-transparent via-gray-300 to-transparent z-20" />

      {/* Bottom Accent Line */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent z-20"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
      />
    </section>
  );
}
