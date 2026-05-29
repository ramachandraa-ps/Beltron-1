function Services() {
  const pathways = [
    {
      title: "Citizens & Job Seekers",
      icon: "users",
      desc: "Access recruitment portals, training programs, and check application statuses.",
      color: "bg-[var(--primary)]",
      links: ["Current Openings", "Admit Cards & Results", "Skill Training Initiatives"]
    },
    {
      title: "MSMEs & Vendors",
      icon: "briefcase",
      desc: "Participate in e-procurement, track empanelment, and view active RFPs.",
      color: "bg-[var(--secondary)]",
      links: ["E-Procurement Portal", "Vendor Registration", "Tender Archieves"]
    },
    {
      title: "Government Departments",
      icon: "building",
      desc: "Request IT infrastructure, software solutions, and manpower deployment.",
      color: "bg-[var(--accent)]",
      links: ["Service Request Dashboard", "Project Tracking", "Resource Requisition"]
    }
  ];

  return (
    <section className="py-24 bg-[var(--bg-body)] relative" data-name="services" data-file="components/Services.js">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-800">Dedicated Pathways</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg">Streamlined access to services designed specifically for your entity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {pathways.map((path, idx) => (
            <div key={idx} className="card p-8 flex flex-col hover:-translate-y-2 rounded-[2.5rem]">
              <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 mx-auto ${path.color} text-white`} style={{
                boxShadow: 'inset 4px 4px 8px rgba(255,255,255,0.4), inset -4px -4px 8px rgba(0,0,0,0.1), 6px 6px 12px rgba(163,177,198,0.4)'
              }}>
                <div className={`icon-${path.icon} text-3xl`}></div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-center text-gray-800">{path.title}</h3>
              <p className="text-gray-500 font-medium mb-8 min-h-[3rem] text-center text-base leading-relaxed">{path.desc}</p>
              
              <ul className="space-y-4 mb-8 bg-white/40 p-6 rounded-3xl" style={{
                boxShadow: 'inset 2px 2px 5px rgba(163,177,198,0.2), inset -2px -2px 5px rgba(255,255,255,1)'
              }}>
                {path.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="flex items-center text-[15px] text-gray-700 font-bold hover:text-[var(--primary)] transition-all group">
                      <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center mr-3 shadow-sm group-hover:scale-110 transition-transform text-[var(--primary)]">
                        <div className="icon-chevron-right text-xs"></div>
                      </div>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
              
              <button className="btn-outline w-full mt-auto flex items-center justify-center py-4 text-base group">
                <span>Access Module</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}