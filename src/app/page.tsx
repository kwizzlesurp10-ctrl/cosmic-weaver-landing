"use client";

import React from "react";
import StarField from "@/components/StarField";
import CosmicCore from "@/components/CosmicCore";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden font-sans text-white">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <StarField />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 backdrop-blur-sm bg-black/10 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 animate-pulse"></div>
          <span className="text-xl font-bold tracking-tighter">COSMIC WEAVER</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-white/70">
          <a href="#" className="hover:text-white transition-colors">Starmap</a>
          <a href="#" className="hover:text-white transition-colors">Constellations</a>
          <a href="#" className="hover:text-white transition-colors">Signals</a>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" className="text-white hover:text-white hover:bg-white/10">Log In</Button>
          <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6">Launch</Button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center pt-20">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-indigo-300">
            <span className="w-2 h-2 rounded-full bg-indigo-400 mr-2 animate-pulse"></span>
            System Operational
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40"
        >
          WEAVE YOUR <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">DIGITAL COSMOS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-2xl text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed"
        >
          The interface between human creativity and infinite possibility.
          Orchestrate complex systems with the elegance of starlight.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-6"
        >
          <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border border-white/10 shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)]">
            Initialize Sequence
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-md">
            View Schematics
          </Button>
        </motion.div>

        {/* Interactive 3D Core */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-16 w-full max-w-4xl"
        >
          <CosmicCore />
        </motion.div>

      </div>
    </main>
  );
}
