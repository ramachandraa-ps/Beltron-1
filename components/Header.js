function Header({ fontSize, setFontSize, highContrast, setHighContrast }) {
  const [lang, setLang] = React.useState('English');

  return (
    <header className="w-full bg-[var(--clay-bg)] sticky top-0 z-50 rounded-b-[2.5rem]" style={{
      boxShadow: '0 10px 20px rgba(163, 177, 198, 0.2), 0 2px 5px rgba(255, 255, 255, 0.5)'
    }} data-name="header" data-file="components/Header.js">
      {/* Top Bar - Government Branding & Accessibility */}
      <div className="bg-[#e2eaf2] py-2 px-6 text-sm font-medium rounded-t-none rounded-b-3xl mx-2">
        <div className="container mx-auto flex flex-wrap justify-between items-center">
          <div className="flex items-center space-x-4 text-gray-600">
            <span>Government of Bihar</span>
            <span className="hidden sm:inline text-gray-400">|</span>
            <a href="#main-content" className="hover:text-[var(--primary)] transition-colors focus:outline-none">Skip to Main Content</a>
          </div>
          
          <div className="flex items-center space-x-3 sm:space-x-4 mt-2 sm:mt-0">
            {/* Text Size Tools */}
            <div className="flex items-center space-x-2 border-r-2 pr-4 border-gray-300">
              <button onClick={() => setFontSize('small')} className="accessibility-btn py-1 px-2" aria-label="Decrease font size">A-</button>
              <button onClick={() => setFontSize('normal')} className="accessibility-btn py-1 px-2" aria-label="Normal font size">A</button>
              <button onClick={() => setFontSize('large')} className="accessibility-btn py-1 px-2" aria-label="Increase font size">A+</button>
            </div>
            
            {/* Contrast Toggle */}
            <button 
              onClick={() => setHighContrast(!highContrast)} 
              className="accessibility-btn flex items-center py-1 px-3"
              aria-label="Toggle High Contrast"
            >
              <div className="icon-moon mr-1"></div>
              <span className="hidden sm:inline">Contrast</span>
            </button>

            {/* Language Selector */}
            <select 
              className="accessibility-btn border-none cursor-pointer pr-6 py-1"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              aria-label="Select Language"
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी</option>
              <option value="Bhojpuri">भोजपुरी</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-6 py-4 md:py-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer gap-4 group">
            <div className="relative p-2 bg-white rounded-2xl" style={{
              boxShadow: '4px 4px 10px rgba(163, 177, 198, 0.4), -4px -4px 10px rgba(255, 255, 255, 0.8)'
            }}>
              <img 
                src="https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/5c0fea3c-48d5-421c-acce-76077c926382.webp" 
                alt="BELTRON Logo" 
                className="h-10 md:h-12 object-contain"
              />
            </div>
            <div className="hidden sm:block pl-4">
              <h1 className="text-xl md:text-2xl font-bold text-gray-800 leading-none m-0 tracking-tight">BELTRON</h1>
              <p className="text-sm font-medium text-gray-500 m-0 leading-none mt-1">Bihar State Electronics Development Corporation Ltd.</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-2 font-bold text-sm">
            <a href="#" className="px-5 py-2.5 text-[var(--primary)] bg-white rounded-full shadow-[inset_2px_2px_5px_rgba(163,177,198,0.3),inset_-2px_-2px_5px_rgba(255,255,255,1)]">Home</a>
            <a href="#" className="px-5 py-2.5 text-gray-600 hover:text-[var(--primary)] hover:bg-white rounded-full transition-all">About Us</a>
            <a href="#" className="px-5 py-2.5 text-gray-600 hover:text-[var(--primary)] hover:bg-white rounded-full transition-all">Services</a>
            <a href="#" className="px-5 py-2.5 text-gray-600 hover:text-[var(--primary)] hover:bg-white rounded-full transition-all">Tenders</a>
            <a href="#" className="px-5 py-2.5 text-gray-600 hover:text-[var(--primary)] hover:bg-white rounded-full transition-all">Careers</a>
            <div className="pl-4 ml-2">
              <button className="btn-primary flex items-center">
                <div className="icon-user mr-2 text-base"></div>
                Citizen Login
              </button>
            </div>
          </nav>

          <button className="lg:hidden p-3 rounded-2xl bg-[var(--clay-bg)] shadow-[4px_4px_8px_rgba(163,177,198,0.4),-4px_-4px_8px_rgba(255,255,255,0.8)] text-gray-700">
            <div className="icon-menu text-2xl"></div>
          </button>
        </div>
      </div>
    </header>
  );
}