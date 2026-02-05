"use client";

import { Lightbulb, Settings, FileText, Atom, Check } from "lucide-react";

export function HeroIllustration() {
  return (
    <div className="relative h-72 w-72 flex-shrink-0 lg:h-96 lg:w-96">
      {/* Background glow */}
      <div className="absolute inset-0 rounded-full bg-indigo-400/20 blur-3xl" />
      
      {/* Floating elements container */}
      <div className="relative h-full w-full">
        
        {/* Center glassmorphism card */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            {/* Glass card shadow */}
            <div className="absolute inset-0 rounded-2xl bg-indigo-600 blur-xl opacity-40" />
            
            {/* Glass card */}
            <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-2xl border border-white/30 bg-white/70 shadow-2xl backdrop-blur-md lg:h-40 lg:w-40">
              {/* Inner border effect */}
              <div className="absolute inset-[1px] rounded-2xl bg-white/60" />
              
              {/* Content */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 shadow-lg lg:h-16 lg:w-16">
                  <Check className="h-7 w-7 text-white lg:h-8 lg:w-8" strokeWidth={3} />
                </div>
                <span className="text-2xl font-bold text-indigo-600 lg:text-3xl">
                  5+
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Lightbulb - Top Left */}
        <div className="absolute left-4 top-8 lg:left-6 lg:top-10">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-amber-400 blur-lg opacity-50" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-white/80 shadow-lg backdrop-blur-sm lg:h-14 lg:w-14">
              <Lightbulb className="h-6 w-6 text-amber-500 lg:h-7 lg:w-7" />
            </div>
          </div>
        </div>
        
        {/* Gear - Top Right */}
        <div className="absolute right-6 top-12 lg:right-8 lg:top-14">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-indigo-500 blur-lg opacity-50" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/40 bg-white/80 shadow-lg backdrop-blur-sm lg:h-13 lg:w-13">
              <Settings className="h-5 w-5 text-indigo-600 lg:h-6 lg:w-6" />
            </div>
          </div>
        </div>
        
        {/* Document - Bottom Left */}
        <div className="absolute bottom-12 left-6 lg:bottom-14 lg:left-8">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-violet-500 blur-lg opacity-50" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/40 bg-white/80 shadow-lg backdrop-blur-sm lg:h-13 lg:w-13">
              <FileText className="h-5 w-5 text-violet-600 lg:h-6 lg:w-6" />
            </div>
          </div>
        </div>
        
        {/* Atom - Bottom Right */}
        <div className="absolute bottom-8 right-4 lg:bottom-10 lg:right-6">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-cyan-400 blur-lg opacity-50" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-white/80 shadow-lg backdrop-blur-sm lg:h-14 lg:w-14">
              <Atom className="h-6 w-6 text-cyan-600 lg:h-7 lg:w-7" />
            </div>
          </div>
        </div>
        
        {/* Small decorative dots */}
        <div className="absolute left-16 top-4 h-2 w-2 rounded-full bg-indigo-400/60 lg:left-20 lg:top-6" />
        <div className="absolute right-16 top-6 h-1.5 w-1.5 rounded-full bg-violet-400/60 lg:right-20 lg:top-8" />
        <div className="absolute bottom-6 left-14 h-1.5 w-1.5 rounded-full bg-purple-400/60 lg:bottom-8 lg:left-18" />
        <div className="absolute bottom-4 right-14 h-2 w-2 rounded-full bg-cyan-400/60 lg:bottom-6 lg:right-18" />
      </div>
    </div>
  );
}
