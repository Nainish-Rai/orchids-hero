"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLenis } from "./useLenis";

export default function Home() {
  useLenis();

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const leftImageY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rightImageY = useTransform(scrollYProgress, [0, 1], [100, -300]);
  const bottomImageY = useTransform(scrollYProgress, [0, 1], [0, -250]);

  const leftImageRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const rightImageRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const bottomImageRotate = useTransform(scrollYProgress, [0, 1], [0, -3]);

  return (
    <div className="min-h-screen bg-[url('/bg.png')] bg-cover bg-no-repeat bg-bottom  h-[170vh] flex flex-col items-center justify-center py-32">
      <motion.h1
        className="text-7xl text-gray-100 font-medium font-serif text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Make Beautiful Websites <br /> with Orchids
      </motion.h1>
      <div className="mt-4 text-center text-gray-200">
        <p className="text-lg">The website builder loved by designers</p>
      </div>
      <button className="mt-4 px-6 py-2 bg-white text-black rounded-xl cursor-pointer hover:shadow-lg transition-shadow duration-300 active:scale-95">
        Get Started
      </button>
      <div ref={containerRef} className="mt-16 relative">
        <motion.div style={{ y: mainImageY }}>
          <Image
            src="/s1.png"
            alt="Main orchid"
            width={1000}
            height={1000}
            className="rounded-2xl shadow-2xl"
          />
        </motion.div>

        <motion.div
          className="absolute top-16 -left-32"
          style={{
            y: leftImageY,
            rotate: leftImageRotate,
          }}
          whileHover={{
            scale: 1.05,
            rotate: -10,
            transition: { duration: 0.3 },
          }}
        >
          <Image
            src="/s3.png"
            alt="Left orchid"
            width={300}
            height={200}
            className="rounded-2xl shadow-2xl"
          />
        </motion.div>

        <motion.div
          className="absolute top-16 -right-32"
          style={{
            y: rightImageY,
            rotate: rightImageRotate,
          }}
          whileHover={{
            scale: 1.05,
            rotate: 10,
            transition: { duration: 0.3 },
          }}
        >
          <Image
            src="/s4.png"
            alt="Right orchid"
            width={300}
            height={200}
            className="rounded-2xl shadow-2xl"
          />
        </motion.div>

        <motion.div
          className="absolute -bottom-20 left-32"
          style={{
            y: bottomImageY,
            rotate: bottomImageRotate,
          }}
          whileHover={{
            scale: 1.1,
            rotate: -8,
            transition: { duration: 0.3 },
          }}
        >
          <Image
            src="/s7.png"
            alt="Bottom orchid"
            width={200}
            height={200}
            className="rounded-2xl shadow-2xl"
          />
        </motion.div>
      </div>
    </div>
  );
}
