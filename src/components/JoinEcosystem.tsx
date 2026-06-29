// //Desktop View

// import React from "react";
// import { Icon } from "@iconify/react";

// // --- Sign Up Form Card ---
// const SignUpCard: React.FC<{ title: string }> = ({ title }) => (
//   <div className="bg-[#1a1a1a] border border-[#ffffff] rounded-lg p-5 flex flex-col gap-4 flex-1">
//     <p 
//       className="text-white font-bold uppercase text-xl tracking-widest mb-1"
//       style={{ fontFamily: "'Orbitron', sans-serif" }}
//     >{title}</p>
//     <input
//       type="text"
//       placeholder="Name"
//       className="bg-transparent border border-[#3a3a3a] rounded px-3 py-2 text-white text-m outline-none focus:border-red-500 transition-colors"
//     />
//     <input
//       type="text"
//       placeholder="Location"
//       className="bg-transparent border border-[#3a3a3a] rounded px-3 py-2 text-white text-m outline-none focus:border-red-500 transition-colors"
//     />
//     <input
//       type="text"
//       placeholder="Enroll"
//       className="bg-transparent border border-[#3a3a3a] rounded px-3 py-2 text-white text-m outline-none focus:border-red-500 transition-colors"
//     />
//     <button className="w-full py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-bold uppercase tracking-widest rounded transition-colors duration-200 mt-1">
//       SIGN UP
//     </button>
//   </div>
// );

// // --- Sponsor Item ---
// const SponsorItem: React.FC<{ logo: string; name: string; className?: string }> = ({ logo, name, className = "h-12" }) => (
//   <div className="flex items-center gap-3">
//       <img 
//         src={logo} 
//         alt={name}  
//         className={`${className} w-auto object-contain`}
//         onError={(e) => {
//         (e.target as HTMLImageElement).style.display = 'none';
//       }} />
//     <span className="text-gray-500 text-m font-bold uppercase tracking-wide whitespace-pre-line">{name}</span>
//   </div>
// );

// // --- Sponsors Data ---
// const sponsors = [
//   { logo: "/sponsor1.png",   name: "NIT DELHI", className : "h-15" },
//   { logo: "/sponsor2.png",  name: "INDIAN BIT", className : "h-20" },
//   { logo: "/sponsor3.png", name: "NIT SILCHAR", className : "h-16" },
//   { logo: "/sponsor4.png",     name: "ROBO \n COMPANY", className: "h-30 ml-[-38]" },
//   { logo: "/sponsor5.png",  name: "IIT BOMBAY", className : "h-15 ml-6" },
//   { logo: "/sponsor6.png",  name: "ROBO \nCOMPANY", className : "h-30 ml-[-30]" },
// ];

// // --- Quick Links Data ---
// const quickLinksCol1 = ["The Arena", "Episodes", "National Rankings", "Programs", "Rulebooks"];
// const quickLinksCol2 = ["Join the Team", "Sponsorships", "Help Center", "Contact Us", "Legal"];

// // --- Social Icons ---
// const socialIcons = [
//   { icon: "mdi:youtube",   label: "YouTube" },
//   { icon: "mdi:instagram", label: "Instagram" },
//   { icon: "mdi:facebook",  label: "Facebook" },
//   { icon: "mdi:twitter",   label: "Twitter" },
// ];

// // --- Main Section ---
// const JoinEcosystem: React.FC = () => {
//   return (
//     <footer className="w-full bg-[#000000] pt-15 pb-8 px-30 mt-[-10] rounded-t-xl">

//       {/* Title */}
//       <h2
//         className="text-white font-extrabold uppercase text-3xl md:text-4xl tracking-wide mb-14"
//         style={{ fontFamily: "'Orbitron', sans-serif" }}
//       >
//         JOIN THE ECOSYSTEM
//       </h2>

//       {/* 3 Sign Up Cards */}
//       <div className="flex gap-10 mb-12">
//         <SignUpCard title="BECOME IN JUDGE" />
//         <SignUpCard title="VOLUNTEER" />
//         <SignUpCard title="COMMUNITY MEMBER" />
//       </div>

//       {/* Sponsors */}
//       <div className="mb-10 mt-20">
//         <p
//           className="text-white font-extrabold uppercase text-2xl tracking-widest mb-6"
//           style={{ fontFamily: "'Orbitron', sans-serif" }}
//         >
//           SPONSORS
//         </p>
//         <div className="grid grid-cols-3 gap-x-25 gap-y-12">
//           {sponsors.map((s, i) => (
//             <SponsorItem key={i} {...s} />
//           ))}
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="border-t border-[#ffffff] mb-8" />

//       {/* Footer Bottom — Quick Links + Social Media */}
//       <div className="flex justify-between items-start">

//         {/* Quick Links */}
//         <div>
//           <p
//             className="text-white font-extrabold uppercase text-lg tracking-widest mb-4"
//             style={{ fontFamily: "'Orbitron', sans-serif" }}
//           >
//             QUICK LINKS
//           </p>
//           <div className="flex gap-12">
//             <div className="flex flex-col gap-2">
//               {quickLinksCol1.map((link, i) => (
//                 <a key={i} href="#" className="text-gray-400 text-m hover:text-white transition-colors">
//                   {link}
//                 </a>
//               ))}
//             </div>
//             <div className="flex flex-col gap-2">
//               {quickLinksCol2.map((link, i) => (
//                 <a key={i} href="#" className="text-gray-400 text-m hover:text-white transition-colors">
//                   {link}
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Social Media */}
//         <div>
//           <p
//             className="text-white font-extrabold uppercase text-lg tracking-widest mb-4 text-center"
//             style={{ fontFamily: "'Orbitron', sans-serif" }}
//           >
//             SOCIAL MEDIA
//           </p>
//           <div className="flex gap-8">
//             {socialIcons.map((s, i) => (
//               <a
//                 key={i}
//                 href="#"
//                 aria-label={s.label}
//               >
//                 <Icon icon={s.icon} width={36} height={36} color="white" />
//               </a>
//             ))}
//           </div>
//         </div>

//       </div>

//     </footer>
//   );
// };

// export default JoinEcosystem;

//Responsive View

import React from "react";
import { Icon } from "@iconify/react";

// ---------------- Sign Up Card ----------------

interface SignUpCardProps {
  title: string;
}

const SignUpCard: React.FC<SignUpCardProps> = ({ title }) => (
  <div className="bg-[#1a1a1a] border border-white rounded-lg p-5 flex flex-col gap-4 h-full">

    <p
      className="text-white font-bold uppercase text-lg sm:text-xl tracking-widest"
      style={{ fontFamily: "'Orbitron', sans-serif" }}
    >
      {title}
    </p>

    <input
      type="text"
      placeholder="Name"
      className="bg-transparent border border-[#3a3a3a] rounded px-3 py-3 text-white outline-none focus:border-red-500"
    />

    <input
      type="text"
      placeholder="Location"
      className="bg-transparent border border-[#3a3a3a] rounded px-3 py-3 text-white outline-none focus:border-red-500"
    />

    <input
      type="text"
      placeholder="Enroll"
      className="bg-transparent border border-[#3a3a3a] rounded px-3 py-3 text-white outline-none focus:border-red-500"
    />

    <button className="w-full py-3 bg-red-500 hover:bg-red-700 rounded uppercase text-white font-bold tracking-widest transition">
      SIGN UP
    </button>

  </div>
);

// ---------------- Sponsor ----------------

interface SponsorProps {
  logo: string;
  name: string;
  className?: string;
}

const SponsorItem: React.FC<SponsorProps> = ({
  logo,
  name,
  className = "h-14",
}) => (
  <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">

    <img
      src={logo}
      alt={name}
      className={`${className} w-auto object-contain`}
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />

    <span className="text-gray-400 font-bold uppercase whitespace-pre-line">
      {name}
    </span>

  </div>
);

// ---------------- Data ----------------

const sponsors = [
  { logo: "/sponsor1.png", name: "NIT DELHI", className: "h-14" },
  { logo: "/sponsor2.png", name: "INDIAN BIT", className: "h-20" },
  { logo: "/sponsor3.png", name: "NIT SILCHAR", className: "h-16" },
  { logo: "/sponsor4.png", name: "ROBO\nCOMPANY", className: "h-24" },
  { logo: "/sponsor5.png", name: "IIT BOMBAY", className: "h-14" },
  { logo: "/sponsor6.png", name: "ROBO\nCOMPANY", className: "h-24" },
];

const quickLinksCol1 = [
  "The Arena",
  "Episodes",
  "National Rankings",
  "Programs",
  "Rulebooks",
];

const quickLinksCol2 = [
  "Join the Team",
  "Sponsorships",
  "Help Center",
  "Contact Us",
  "Legal",
];

const socialIcons = [
  { icon: "mdi:youtube", label: "YouTube" },
  { icon: "mdi:instagram", label: "Instagram" },
  { icon: "mdi:facebook", label: "Facebook" },
  { icon: "mdi:twitter", label: "Twitter" },
];

// ---------------- Main ----------------

const JoinEcosystem: React.FC = () => {
  return (
    <footer className="w-full bg-black pt-16 md:pt-20 pb-10 px-5 sm:px-8 lg:px-16 rounded-t-xl">

      {/* Title */}

      <h2
        className="text-white font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl text-center lg:text-left mb-12"
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        JOIN THE ECOSYSTEM
      </h2>

      {/* Forms */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">

        <SignUpCard title="BECOME A JUDGE" />
        <SignUpCard title="VOLUNTEER" />
        <SignUpCard title="COMMUNITY MEMBER" />

      </div>

      {/* Sponsors */}

      <div className="mb-16">

        <p
          className="text-white font-extrabold uppercase text-xl sm:text-2xl mb-8 text-center lg:text-left"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          SPONSORS
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {sponsors.map((sponsor, index) => (
            <SponsorItem
              key={index}
              {...sponsor}
            />
          ))}

        </div>

      </div>

      <div className="border-t border-white my-10" />

      {/* Footer */}

      <div className="flex flex-col lg:flex-row justify-between gap-12">

        {/* Quick Links */}

        <div>

          <h3
            className="text-white uppercase font-extrabold tracking-widest text-lg mb-5 text-center lg:text-left"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            QUICK LINKS
          </h3>

          <div className="grid grid-cols-2 gap-8">

            <div className="flex flex-col gap-3">

              {quickLinksCol1.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  {link}
                </a>
              ))}

            </div>

            <div className="flex flex-col gap-3">

              {quickLinksCol2.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  {link}
                </a>
              ))}

            </div>

          </div>

        </div>

        {/* Social */}

        <div>

          <h3
            className="text-white uppercase font-extrabold tracking-widest text-lg mb-5 text-center"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            SOCIAL MEDIA
          </h3>

          <div className="flex justify-center gap-8">

            {socialIcons.map((social, index) => (
              <a
                key={index}
                href="#"
                aria-label={social.label}
                className="hover:scale-110 transition-transform"
              >
                <Icon
                  icon={social.icon}
                  width={36}
                  height={36}
                  color="white"
                />
              </a>
            ))}

          </div>

        </div>

      </div>

    </footer>
  );
};

export default JoinEcosystem;