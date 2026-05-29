function AnnouncementBanner() {
  const announcements = [
    "New E-Procurement guidelines released for FY 2026-2027.",
    "Admit cards for Data Entry Operator (DEO) exam are now available for download.",
    "Mandatory Cyber Security Framework compliance deadline extended to June 15, 2026.",
    "Registration for Vendor Empanelment is currently open."
  ];

  return (
    <div className="w-full bg-[#e2eaf2] relative z-40 mb-4 rounded-b-3xl" style={{ boxShadow: '0 4px 10px rgba(163,177,198,0.3)' }} data-name="announcement-banner" data-file="components/AnnouncementBanner.js">
      <div className="container mx-auto flex items-stretch h-10 md:h-12 overflow-hidden rounded-b-3xl">
        {/* Badge / Label */}
        <div className="bg-[var(--primary)] flex items-center px-4 md:px-6 relative z-10 shadow-[4px_0_15px_rgba(0,0,0,0.1)]">
          <div className="icon-bell text-white mr-2 md:mr-3 text-sm md:text-base animate-pulse"></div>
          <span className="text-white font-bold text-xs md:text-sm uppercase tracking-widest whitespace-nowrap">
            Updates
          </span>
        </div>

        {/* Marquee Content */}
        <div className="flex-grow overflow-hidden relative flex items-center bg-transparent">
          <div className="absolute left-0 top-0 w-8 h-full bg-gradient-to-r from-[#e2eaf2] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-16 h-full bg-gradient-to-l from-[#e2eaf2] to-transparent z-10 pointer-events-none"></div>
          
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {announcements.map((text, idx) => (
              <a href="#" key={idx} className="group flex items-center mx-6 hover:text-[var(--primary-dark)] transition-colors cursor-pointer">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] mr-3 opacity-80 group-hover:opacity-100 transition-all"></span>
                <span className="text-gray-600 text-xs md:text-sm font-bold group-hover:text-gray-800">{text}</span>
              </a>
            ))}
            {/* Duplicate for seamless infinite loop effect if needed */}
            {announcements.map((text, idx) => (
              <a href="#" key={`dup-${idx}`} className="group flex items-center mx-6 hover:text-[var(--primary-dark)] transition-colors cursor-pointer" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] mr-3 opacity-80 group-hover:opacity-100 transition-all"></span>
                <span className="text-gray-600 text-xs md:text-sm font-bold group-hover:text-gray-800">{text}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}