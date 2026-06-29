import React from "react";

// --- Tournament Bracket Component ---
const TournamentBracket: React.FC = () => {
  const slot = "w-25 h-7 bg-[#3a3a3a] rounded-sm";

  return (
    <div className="flex items-center mt-10 ml-2">

      {/* Round 1 — 4 slots */}
      <div className="flex flex-col gap-8">
        <div className={slot} />
        <div className={slot} />
        <div className={slot} />
        <div className={slot} />
      </div>

      {/* R1 → R2 connectors (straight lines using SVG) */}
      <svg width="32" height="200" className="shrink-0">
        {/* Top pair: right from slot1, down, right from slot2 */}
        <line x1="0" y1="14" x2="16" y2="14" stroke="#ef4444" strokeWidth="2" />
        <line x1="16" y1="14" x2="16" y2="72" stroke="#ef4444" strokeWidth="2" />
        <line x1="0" y1="72" x2="16" y2="72" stroke="#ef4444" strokeWidth="2" />
        <line x1="16" y1="38" x2="32" y2="38" stroke="#ef4444" strokeWidth="2" />

        {/* Bottom pair */}
        <line x1="0" y1="130" x2="16" y2="130" stroke="#ef4444" strokeWidth="2" />
        <line x1="16" y1="129" x2="16" y2="195" stroke="#ef4444" strokeWidth="2" />
        <line x1="0" y1="194" x2="16" y2="194" stroke="#ef4444" strokeWidth="2" />
        <line x1="16" y1="164" x2="32" y2="164" stroke="#ef4444" strokeWidth="2" />
      </svg>

      {/* Round 2 — 2 slots */}
      <div className="flex flex-col gap-24">
        <div className={slot} />
        <div className={slot} />
      </div>

      {/* R2 → R3 connectors */}
      <svg width="32" height="180" className="shrink-0">
        <line x1="0" y1="26" x2="16" y2="26" stroke="#ef4444" strokeWidth="2" />
        <line x1="16" y1="25" x2="16" y2="151" stroke="#ef4444" strokeWidth="2" />
        <line x1="0" y1="150" x2="16" y2="150" stroke="#ef4444" strokeWidth="2" />
        <line x1="16" y1="86" x2="32" y2="86" stroke="#ef4444" strokeWidth="2" />
      </svg>

      {/* Round 3 — winner slot */}
      <div className="flex items-center" style={{ marginTop: "-6px" }}>
        <div className={slot} />
      </div>
    </div>
  );
};

// --- Upcoming Event Card ---
interface EventCardProps {
  title: string;
  date: string;
  location: string;
  category: string;
}

const EventCard: React.FC<EventCardProps> = ({ title, date, location, category }) => (
  <div className="bg-[#1e1e2e] border border-[#ffffff] rounded-lg p-5 flex flex-col gap-4">
    <h3 className="text-white font-bold text-lg">{title}</h3>
    <div className="flex gap-8 text-sm">
      <div>
        <p className="text-white text-m font-bold">Date</p>
        <p className="text-white text-m font-bold">{date}</p>
      </div>
      <div>
        <p className="text-white text-m font-bold">Location</p>
        <p className="text-white text-m font-bold">{location}</p>
      </div>
      <div>
        <p className="text-white text-m font-bold">Category</p>
        <p className="text-white text-m font-bold">{category}</p>
      </div>
    </div>
    <button className="w-90 py-2.5 bg-red-500 hover:bg-red-800 text-white text-sm font-bold uppercase tracking-widest rounded transition-colors duration-200 ml-5">
      REGISTER
    </button>
  </div>
);

// --- Past Result Row ---
interface PastResultProps {
  title: string;
  subtitle: string;
  isLast?: boolean;
}

const PastResult: React.FC<PastResultProps> = ({ title, subtitle, isLast }) => (
  <div className={`py-5 ${!isLast ? "border-b border-[#ffffff]" : ""}`}>
    <p className="text-white font-bold text-base">{title}</p>
    <p className="text-gray-500 text-sm mt-0.5">{subtitle}</p>
  </div>
);

// --- Main Section ---
const CompetitionsSection: React.FC = () => {
  return (
    <section className="w-full bg-[#111118] py-28 px-8">
      {/* Section Title */}
      <h2
        className="text-white font-extrabold uppercase text-4xl mb-8 tracking-wide"
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        COMPETITIONS & EVENTS
      </h2>

      {/* Three Columns — equal height */}
      <div className="grid grid-cols-3 gap-6 items-stretch">

        {/* Column 1 — LIVE NOW */}
        <div className="flex flex-col">
          <p 
            className="text-red-500 font-bold uppercase text-sm tracking-widest mb-4"
            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.2rem" }}
          >
            LIVE NOW
          </p>
          <div className="bg-[#1a1a2a] border border-[#ffffff] rounded-lg p-5 flex-1">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-lg">Bengaluru Regionals</h3>
                <p className="text-gray-500 text-sm">Lorem Ipsum</p>
              </div>
              <button className="text-xs font-bold px-3 py-1 rounded bg-red-500 hover:bg-red-800 text-white uppercase tracking-widest transition-colors duration-200">
                Ongoing
              </button>
            </div>
            <div className="border-t border-[#ffffff] mt-4" />
            <TournamentBracket />
          </div>
        </div>

        {/* Column 2 — UPCOMING */}
        <div className="flex flex-col">
          <p 
            className="text-white font-bold uppercase text-sm tracking-widest mb-4"
            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.2rem" }}
          >
            UPCOMING
          </p>
          <div className="flex flex-col gap-4 flex-1">
            <EventCard
              title="Event in Mumbai"
              date="11/11/25"
              location="BKC"
              category="Lorem"
            />
            <EventCard
              title="Event in Delhi"
              date="11/11/25"
              location="BKC"
              category="Lorem"
            />
          </div>
        </div>

        {/* Column 3 — PAST RESULTS */}
        <div className="flex flex-col">
          <p 
            className="text-white font-bold uppercase text-sm tracking-widest mb-4"
            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.2rem" }}
          >
            PAST RESULTS
          </p>
          <div className="bg-[#1a1a2a] border border-[#fcfcff] rounded-lg px-5 flex-1 flex flex-col justify-">
            <PastResult title="Bengaluru Regionals" subtitle="Lorem Ipsum" />
            <PastResult title="Bengaluru Regionals" subtitle="Lorem Ipsum" />
            <PastResult title="Bengaluru Regionals" subtitle="Lorem Ipsum" isLast />
          </div>
        </div>

      </div>
    </section>
  );
};

export default CompetitionsSection;
