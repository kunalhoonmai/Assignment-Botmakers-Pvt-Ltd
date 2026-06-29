// //Desktop View

// import React from "react";

// // --- Discipline Data ---
// const disciplines = [
//   { name: "Robo Race",                   image: "/sports1.png" },
//   { name: "Line Follower",               image: "/sports2.png" },
//   { name: "RC Racing",                   image: "/sports3.png" },
//   { name: "FPV Drone Racing & Aeromodelling", image: "/sports4.png" },
//   { name: "Robo Hockey",                 image: "/sports5.png" },
//   { name: "Robo War",                    image: "/sports6.png" },
// ];

// // --- Discipline Card ---
// const DisciplineCard: React.FC<{ name: string; image: string }> = ({ name, image }) => (
//   <div className="flex flex-col rounded-xl overflow-hidden cursor-pointer group border border-[#2a2a2a] hover:border-white transition-all duration-300">
    
//     {/* Image */}
//     <div className="relative h-40 bg-[#1a1a1a] overflow-hidden">
//       <img
//         src={image}
//         alt={name}
//         className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//       />
//     </div>

//     {/* Black label bar — fixed height */}
//     <div className="bg-[#111111] px-4 py-3 min-h-[86px] flex items-center justify-center">
//       <p className="text-white font-medium text-xl text-center">{name}</p>
//     </div>

//   </div>
// );

// // --- Main Section ---
// const SportSection: React.FC = () => {
//   return (
//     <section className="w-full bg-[#000000] py-20 px-22 mt-[-10] mb-[-12] relative overflow-hidden rounded-xl">

//       {/* Circuit board image — bottom right */}
//       <img
//         src="/sports.png"
//         alt="circuit-board"
//         className="absolute bottom-20 right-36 w-160 h-60 opacity-100 pointer-events-none"
//       />

//       {/* Header */}
//       <div className="mb-8 relative z-10">
//         <p 
//           className="text-red-500 uppercase text-xl tracking-widest mb-1"
//           style={{ fontFamily: "'Orbitron', sans-serif" }}
//         >
//           SPORTS
//         </p>
//         <h2
//           className="text-white font-extrabold uppercase text-3xl md:text-4xl tracking-wide"
//           style={{ fontFamily: "'Orbitron', sans-serif" }}
//         >
//           COMPETITION DISCIPLINES
//         </h2>
//       </div>

//       {/* Grid — row 1: 4 cards, row 2: 2 cards left-aligned */}
//       <div className="relative z-10 flex flex-col gap-8">

//         {/* Row 1 — 4 cards */}
//         <div className="grid grid-cols-4 gap-10">
//           {disciplines.slice(0, 4).map((d, i) => (
//             <DisciplineCard key={i} {...d} />
//           ))}
//         </div>

//         {/* Row 2 — 2 cards, left aligned */}
//         <div className="grid grid-cols-4 gap-10">
//           {disciplines.slice(4).map((d, i) => (
//             <DisciplineCard key={i} {...d} />
//           ))}
//           {/* Empty cells to keep alignment */}
//           <div />
//           <div />
//         </div>

//       </div>
//     </section>
//   );
// };

// export default SportSection;


//Responsive View

import React from "react";

// ---------------- Discipline Data ----------------

const disciplines = [
  { name: "Robo Race", image: "/sports1.png" },
  { name: "Line Follower", image: "/sports2.png" },
  { name: "RC Racing", image: "/sports3.png" },
  { name: "FPV Drone Racing & Aeromodelling", image: "/sports4.png" },
  { name: "Robo Hockey", image: "/sports5.png" },
  { name: "Robo War", image: "/sports6.png" },
];

// ---------------- Card ----------------

interface DisciplineCardProps {
  name: string;
  image: string;
}

const DisciplineCard: React.FC<DisciplineCardProps> = ({ name, image }) => (
  <div className="flex flex-col rounded-xl overflow-hidden border border-[#2a2a2a] hover:border-white transition-all duration-300 group cursor-pointer">

    {/* Image */}

    <div className="relative h-44 sm:h-48 lg:h-44 bg-[#1a1a1a] overflow-hidden">

      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

    </div>

    {/* Title */}

    <div className="bg-[#111111] min-h-[90px] flex items-center justify-center px-4 py-3">

      <p className="text-white text-center font-medium text-lg sm:text-xl leading-snug">
        {name}
      </p>

    </div>

  </div>
);

// ---------------- Main Section ----------------

const SportSection: React.FC = () => {
  return (
    <section className="relative w-full bg-black py-16 md:py-20 lg:py-24 px-5 sm:px-8 lg:px-16 rounded-xl overflow-hidden">

      {/* Background Circuit */}

      <img
        src="/sports.png"
        alt="Circuit"
        className="absolute bottom-0 right-0 w-[260px] sm:w-[380px] lg:w-[650px] opacity-20 lg:opacity-100 pointer-events-none"
      />

      {/* Header */}

      <div className="relative z-10 mb-10">

        <p
          className="text-red-500 uppercase tracking-widest text-lg sm:text-xl mb-2 text-center lg:text-left"
          style={{
            fontFamily: "'Orbitron', sans-serif",
          }}
        >
          SPORTS
        </p>

        <h2
          className="text-white font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl text-center lg:text-left"
          style={{
            fontFamily: "'Orbitron', sans-serif",
          }}
        >
          COMPETITION DISCIPLINES
        </h2>

      </div>

      {/* Cards */}

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {disciplines.map((discipline, index) => (
          <DisciplineCard
            key={index}
            {...discipline}
          />
        ))}

      </div>

    </section>
  );
};

export default SportSection;