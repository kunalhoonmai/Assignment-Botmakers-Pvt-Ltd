import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-[540px] bg-black overflow-hidden">

      {/* Hero Background Image — right side */}
      <img
        src="/hero-bg.png"
        alt="Robotics Arena"
        className="absolute inset-0 ml-115 w-250 h-full object-cover"
      />

      {/* Gradient Image — overlaid on top of hero image, blends left */}
      <img
        src="/gradient.png"
        alt="Gradient"
        className="absolute inset-0 h-full w-full object-fill z-10"
      />

      {/* LIVE Badge — top right */}
      <div className="absolute top-4 right-80 flex items-center gap-3 bg-black/60 backdrop-blur-sm border border-white rounded px-3 py-1.5 z-20">
        <span className="flex items-center gap-1.5 text-white text-xs font-medium">
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-90" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-red-500" />
          </span>
          <span className="text-red-500 font-bold">LIVE</span>
          <span className="text-gray-300">: Episode 14 · Bengaluru Regionals</span>
        </span>
        <button className="text-red-500 text-xs font-bold tracking-wide hover:text-yellow-300 transition-colors">
          WATCH LIVE
        </button>
      </div>

      {/* Hero Content — bottom left */}
      <div className="absolute bottom-0 left-0 px-10 ml-8 pb-28 flex flex-col gap-4 max-w-xl z-20">

        {/* Main Heading */}
        <h1
          className="text-white font-extrabold uppercase leading-none tracking-wide whitespace-nowrap"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(3.5rem, 4.5vw, 4rem)",
            lineHeight: 1.05,
            textShadow: "2px 2px 12px rgba(0,0,0,0.8)",
          }}
        >
          INDIA'S ULTIMATE
          <br />
          ROBOTICS ARENA
        </h1>

        {/* Subheading */}
        <p 
          className="text-gray-300 text-base leading-relaxed"
          style={{
            fontSize: "1.5rem"
          }}
        >
          Build.Compete.Rank. The National
          <br />
          Ecosystem for Robotics Arena
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4 mt-1">
          {/* CREATE ACCOUNT - rounded with right side gradient */}
          <button className="relative px-6 py-2.5 bg-red-500 hover:bg-red-800 text-white text-sm font-bold uppercase tracking-widest transition-colors duration-200 rounded-sm overflow-hidden">
            CREATE ACCOUNT
            <span className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-red-500/10 to-transparent" />
          </button>

          {/* EXPLORE EVENTS - rounded outlined */}
          <button className="px-6 py-2.5 border border-white text-white text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-200 rounded-sm">
            EXPLORE EVENTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
