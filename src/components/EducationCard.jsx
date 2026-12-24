// src/components/EducationCard.jsx

import { FaAward, FaGraduationCap, FaStar, FaRegClock } from "react-icons/fa";

// A small helper to render the correct icon
const AchievementIcon = ({ icon }) => {
  switch (icon) {
    case 'gpa':
      return <FaGraduationCap className="text-gray-200" size={20} />;
    case 'scholarship':
      return <FaAward className="text-amber-200" size={20} />;
    case 'deansList':
      return <FaStar className="text-amber-200" size={20} />;
    case 'status':
      return <FaRegClock className="text-gray-200" size={20} />;
    default:
      return null;
  }
};

const EducationCard = ({ data, onOpenModal, isFirst, isLast }) => {
  // Dynamic classes for seamless joining
  const borderClasses = `border border-slate-700 ${!isFirst ? 'lg:-ml-[1px] -mt-[1px] lg:mt-0' : ''}`;
  const roundedClasses = `rounded-none ${isFirst ? 'rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl' : ''} ${isLast ? 'rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl' : ''}`;

  return (
    <div className={`bg-gray-900/40 ${borderClasses} ${roundedClasses} p-8 shadow-lg backdrop-blur-md flex flex-col h-full hover:-translate-y-2 hover:z-10 transition-all duration-300 relative group`}>
      {/* Header Section */}
      <div className="flex flex-col items-start text-left">
        <img
          loading="lazy"
          decoding="async"
          src={data.logo}
          alt={`${data.university} Logo`}
          className="h-24 w-60 max-w-full mb-6 rounded-md bg-white p-3 object-contain"
        />
        <h3 className="text-2xl font-bold text-white leading-tight text-balance min-h-[64px] flex items-end">{data.degree}</h3>
        <p className="text-base text-gray-200 mt-3 font-medium">{data.university}</p>
        <p className="text-sm text-gray-200 mt-4 flex items-center gap-2">
          <FaRegClock /> {data.dates.replace(" - ", " – ")}
        </p>
      </div>

      {/* Divider */}
      <hr className="border-t border-gray-700 my-6 w-full" />

      {/* Achievements Section */}
      <div className="flex-1">
        {data.summaryAchievements && data.summaryAchievements.length > 0 && (
          <div className="space-y-4">
            {data.summaryAchievements.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="bg-white/5 p-2 rounded-lg mt-0.5 flex-shrink-0">
                  <AchievementIcon icon={item.icon} />
                </div>
                <span className="text-base text-gray-100 font-medium leading-relaxed">{item.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer / Button Section */}
      <div className="mt-8 pt-4">
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex min-h-[44px] items-center gap-2 rounded border border-cyan-400 px-6 py-2 font-bold text-cyan-400 transition-colors duration-300 hover:bg-cyan-400 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          View details
        </button>
      </div>
    </div>
  );
};

export default EducationCard;