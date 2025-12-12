"use client";

import React from "react";
import StarField from "@/components/StarField";
import { Button } from "@/components/ui/button";
import { Badge } from "lucide-react";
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

        {/* Floating UI Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-24 w-full max-w-5xl aspect-video rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          {/* Fake UI Grid */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

          <div className="grid grid-cols-4 h-full divide-x divide-white/5">
            <div className="p-6 flex flex-col justify-between">
              <div className="h-2 w-20 bg-white/10 rounded"></div>
              <div className="space-y-4">
                <div className="h-24 rounded-lg border border-white/5 bg-white/5"></div>
                <div className="h-24 rounded-lg border border-white/5 bg-white/5"></div>
              </div>
            </div>
            <div className="col-span-2 p-6 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.1),transparent_50%)]"></div>
              <span className="font-mono text-xs text-indigo-400 tracking-[0.2em] animate-pulse">AWAITING INPUT...</span>
            </div>
            <div className="p-6">
              <div className="h-full rounded-lg border border-white/5 bg-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
