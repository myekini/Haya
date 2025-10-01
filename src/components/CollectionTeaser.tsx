"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const collectionImages = [
  {
    src: "/architect-blazer-detail.jpg",
    alt: "The sharp lapel and shoulder of The Architect Blazer",
    title: "The Architect Blazer",
  },
  {
    src: "/precision-trouser-detail.jpg",
    alt: "The perfect drape of the fabric on The Precision Trouser",
    title: "The Precision Trouser",
  },
  {
    src: "/foundation-shirt-detail.jpg",
    alt: "The subtle cuff detail of The Foundation Shirt",
    title: "The Foundation Shirt",
  },
  {
    src: "/fabric-texture-detail.jpg",
    alt: "Texture close-up showing fabric quality",
    title: "Premium Materials",
  },
];

export default function CollectionTeaser() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 px-6 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent-light/10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <span className="text-accent">Coming</span>{" "}
            <span className="text-accent-light">Soon</span>
          </motion.h2>

          <motion.p
            className="font-sans text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Get ready for our exclusive collection! Be the first to know when we
            launch and enjoy early access with special perks.
          </motion.p>
        </motion.div>

        {/* Enhanced Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collectionImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{
                duration: 0.6,
                delay: 0.8 + index * 0.1,
                ease: "easeOut",
              }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-neutral-100"
              whileHover={{
                scale: 1.02,
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Subtle gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Title */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-6"
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <h3 className="font-sans text-white text-sm font-medium tracking-wide uppercase">
                  {image.title}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
