function DynamicSections() {
  const [activeTab, setActiveTab] = React.useState('tenders');

  const tabs = [
    { id: 'tenders', label: 'Tenders & RFPs', icon: 'file-text' },
    { id: 'circulars', label: 'Circulars & Notices', icon: 'bell' },
    { id: 'careers', label: 'Recruitment', icon: 'graduation-cap' }
  ];

  const data = {
    tenders: [
      { date: "May 25, 2026", title: "RFP for Selection of System Integrator for Bihar Cloud Services", ref: "BEL/IT/26/045", status: "Active" },
      { date: "May 20, 2026", title: "Empanelment of Agencies for Supply of IT Hardware", ref: "BEL/HW/26/042", status: "Active" },
      { date: "May 15, 2026", title: "Corrigendum: Maintenance of SWAN Network", ref: "BEL/NW/26/039", status: "Closed" }
    ],
    circulars: [
      { date: "May 27, 2026", title: "Holiday Declaration for State Government IT Offices", ref: "CIR/26/102", status: "New" },
      { date: "May 22, 2026", title: "Guidelines for implementing Cyber Security Framework", ref: "CIR/26/101", status: "Info" }
    ],
    careers: [
      { date: "May 26, 2026", title: "Admit Card Download: Data Entry Operator (DEO) Exam 2026", ref: "REC/26/DEO", status: "Important" },
      { date: "May 10, 2026", title: "Final Merit List: Project Manager IT", ref: "REC/26/PM", status: "Result" }
    ]
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': case 'New': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-gray-100 text-gray-800';
      case 'Important': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <section className="py-20 bg-[var(--bg-body)]" data-name="dynamic-sections" data-file="components/DynamicSections.js">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-800">Updates & Notifications</h2>
        </div>

        <div className="card rounded-[2.5rem] p-4 sm:p-8">
          {/* Tabs Header */}
          <div className="flex overflow-x-auto gap-4 mb-8 pb-4 scrollbar-hide">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[160px] py-4 px-6 flex items-center justify-center font-bold text-[15px] rounded-2xl transition-all outline-none border-none
                  ${activeTab === tab.id 
                    ? 'bg-white text-[var(--primary)] shadow-[inset_2px_2px_5px_rgba(163,177,198,0.3),inset_-2px_-2px_5px_rgba(255,255,255,1),4px_4px_8px_rgba(163,177,198,0.2)]' 
                    : 'bg-transparent text-gray-500 shadow-[inset_4px_4px_8px_rgba(163,177,198,0.4),inset_-4px_-4px_8px_rgba(255,255,255,0.8)] hover:text-gray-700'}`}
              >
                <div className={`icon-${tab.icon} mr-2 text-xl`}></div>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-transparent">
            <ul className="space-y-6">
              {data[activeTab].map((item, idx) => (
                <li key={idx} className="p-6 bg-white/40 rounded-3xl transition-colors flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center" style={{
                  boxShadow: 'inset 2px 2px 5px rgba(163,177,198,0.2), inset -2px -2px 5px rgba(255,255,255,0.8)'
                }}>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-bold text-gray-500 flex items-center bg-white px-3 py-1.5 rounded-xl shadow-sm">
                        <div className="icon-calendar text-sm mr-1.5 text-[var(--primary)]"></div>
                        {item.date}
                      </span>
                      <span className={`text-[10px] px-3 py-1.5 font-bold rounded-xl shadow-sm uppercase ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <a href="#" className="text-xl font-bold text-gray-800 hover:text-[var(--primary)] transition-colors line-clamp-2 mt-2 leading-snug">
                      {item.title}
                    </a>
                    <div className="text-sm font-semibold text-gray-500 mt-4 flex items-center bg-white/60 inline-flex px-4 py-2 rounded-xl">
                      <div className="icon-file-text text-sm mr-2 text-[var(--accent)]"></div>
                      Reference No: <span className="text-gray-700 ml-2">{item.ref}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 w-full sm:w-auto mt-2 sm:mt-0">
                    <button className="accessibility-btn px-6 py-3 rounded-2xl flex items-center justify-center group text-gray-700">
                      <div className="icon-eye mr-2 text-[var(--primary)] group-hover:scale-110 transition-transform"></div>
                      View
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 text-center">
            <button className="btn-outline px-8">
              View All {tabs.find(t => t.id === activeTab).label}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}