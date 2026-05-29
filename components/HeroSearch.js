function HeroSearch() {
  const [query, setQuery] = React.useState('');
  const [suggestions, setSuggestions] = React.useState([]);

  const mockSuggestions = [
    "New Vendor Registration",
    "Latest E-Procurement Tenders",
    "Data Entry Operator Recruitment",
    "IT Consultant Empanelment",
    "Digital Signature Certificate (DSC)"
  ];

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.length > 2) {
      setSuggestions(mockSuggestions.filter(s => s.toLowerCase().includes(val.toLowerCase())));
    } else {
      setSuggestions([]);
    }
  };

  return (
    <section id="main-content" className="relative pb-16 pt-10 bg-[var(--bg-body)]" data-name="hero" data-file="components/HeroSearch.js">
      <div className="relative pt-12 pb-24 mb-6">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-5xl">
          <div className="inline-block px-6 py-2 rounded-full bg-white/50 backdrop-blur-sm text-[var(--primary)] font-bold mb-6" style={{
            boxShadow: 'inset 2px 2px 5px rgba(255,255,255,1), 4px 4px 10px rgba(163,177,198,0.3)'
          }}>
            Welcome to the new Citizen Portal
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-800 tracking-tight leading-tight">Empowering Bihar's <br/><span className="text-[var(--primary)]">Digital Future</span></h2>
          <p className="text-lg md:text-xl text-gray-600 mb-0 font-medium max-w-2xl mx-auto leading-relaxed">Access government IT services, tenders, and citizen resources seamlessly in one place.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-3xl mx-auto">
          <div className="card p-4 sm:p-6 bg-[var(--clay-bg)] rounded-[2.5rem]">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-gray-400">
                  <div className="icon-search text-xl"></div>
                </div>
                <input 
                  type="text" 
                  className="form-input pl-14 text-lg py-5"
                  placeholder="What are you looking for?"
                  value={query}
                  onChange={handleSearch}
                  aria-label="Search the portal"
                />
              </div>
              <button className="btn-primary whitespace-nowrap py-5 px-10 text-lg">
                Search
              </button>
            </div>

            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-6 card overflow-hidden z-30 text-left border-none bg-white rounded-3xl p-2">
                <ul className="py-2">
                  {suggestions.map((s, i) => (
                    <li key={i}>
                      <a href="#" className="block px-6 py-4 text-gray-700 hover:bg-[#f4f7fb] hover:text-[var(--primary)] rounded-2xl transition-colors flex items-center font-medium">
                        <div className="icon-arrow-right text-lg mr-4 text-gray-300"></div>
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="mt-10 flex flex-wrap justify-center items-center gap-3 sm:gap-4 text-sm text-gray-600 font-bold">
            <span className="mr-2 text-gray-500">Trending:</span>
            <a href="#" className="accessibility-btn rounded-full px-5 py-2.5 flex items-center hover:text-[var(--primary)]"><div className="icon-trending-up text-base mr-2 text-[var(--accent)]"></div> Active Tenders</a>
            <a href="#" className="accessibility-btn rounded-full px-5 py-2.5 flex items-center hover:text-[var(--primary)]"><div className="icon-trending-up text-base mr-2 text-[var(--accent)]"></div> DEO Results</a>
            <a href="#" className="accessibility-btn rounded-full px-5 py-2.5 flex items-center hover:text-[var(--primary)]"><div className="icon-trending-up text-base mr-2 text-[var(--accent)]"></div> Empanelment Status</a>
          </div>
        </div>
      </div>
    </section>
  );
}