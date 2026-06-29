import React from "react";

// --- Icons ---
import { FaTools } from "react-icons/fa";
import { Icon } from "@iconify/react";

// --- Step Data ---
const steps = [
  { step: "STEP 1", label: "BUILD YOUR\nTEAM", icon: <FaTools className="w-14 h-14 text-white" size={40} /> },
  { step: "STEP 2", label: "COMPETE ACROSS\nINDIA", icon: <Icon icon="game-icons:indian-palace" className="w-14 h-14 text-white" width={40} height={40} /> },
  { step: "STEP 3", label: "EARN NATIONAL\nRANKING & VALUE", icon: <Icon icon="solar:ranking-linear" className="w-14 h-14 text-white" width={40} height={40} /> },
  { step: "STEP 4", label: "JOIN THE\nLEAGUE", icon: <Icon icon="boxicons:community" className="w-14 h-14 text-white" width={40} height={40} /> },
];

// --- Step Circle ---
const StepCircle: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <div className="relative flex items-center justify-center">
    {/* Outer dark ring */}
    <div className="w-34 h-34 rounded-full bg-[#2a2a2a] flex items-center justify-center">
      {/* Blue glowing inner ring */}
      <div
        className="w-28 h-28 rounded-full flex items-center justify-center bg-[#1a1a2e]"
        style={{
          border: "3px solid blue",
        }}
      >
        {icon}
      </div>
    </div>
  </div>
);

// --- Main Section ---
const UserJourney: React.FC = () => {
  return (
    <section className="w-full bg-black py-16 px-8 mt-[-15] rounded-2xl">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-red-500 uppercase text-2xl tracking-widest mb-2">
          USER JOURNEY
        </p>
        <h2
          className="text-white font-bold uppercase text-4xl md:text-5xl tracking-wide mb-3"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          YOUR PATH TO THE LEAGUE
        </h2>
        <p className="text-gray-500 font-bold text-xl">Lorem Ipsum Lorem Ipsum Lorem Ipsum</p>
      </div>

      {/* Steps Row */}
      <div className="relative flex items-start justify-center max-w-4xl mx-auto">

        {/* Blue line — behind circles */}
        <div
          className="absolute left-0 right-0 z-0"
          style={{
            top: "56px",
            height: "4px",
            background: "blue",
          }}
        />

        {/* Steps */}
        <div className="relative z-10 flex items-start justify-between w-full">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center flex-1 min-w-[130px] mr-32">
              <StepCircle icon={s.icon} />
              <div className="w-px h-10 border-2 border-white mb-3" />
              <p className="text-red-500 text-m tracking-widest mb-2">{s.step}</p>
              <p className="text-white text-m uppercase text-center leading-snug max-w-[140px]">
                {s.label.replace(/\n/g, " ")}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default UserJourney;
