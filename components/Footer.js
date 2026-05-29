function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10" data-name="footer" data-file="components/Footer.js">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div>
            <div className="mb-6 inline-block">
              <img 
                src="https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/5c0fea3c-48d5-421c-acce-76077c926382.webp" 
                alt="BELTRON Logo" 
                className="h-12 object-contain drop-shadow-sm"
              />
            </div>
            <p className="text-sm text-gray-600 mb-6 font-medium leading-relaxed">
              Bihar State Electronics Development Corporation Ltd. is the nodal agency for promoting IT and e-Governance in the State of Bihar.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--clay-bg)] flex items-center justify-center text-gray-600 hover:text-[var(--primary)] hover:scale-110 transition-all shadow-[4px_4px_8px_rgba(163,177,198,0.4),-4px_-4px_8px_rgba(255,255,255,0.8)]" aria-label="Twitter"><div className="icon-twitter text-lg"></div></a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--clay-bg)] flex items-center justify-center text-gray-600 hover:text-[var(--primary)] hover:scale-110 transition-all shadow-[4px_4px_8px_rgba(163,177,198,0.4),-4px_-4px_8px_rgba(255,255,255,0.8)]" aria-label="Facebook"><div className="icon-facebook text-lg"></div></a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--clay-bg)] flex items-center justify-center text-gray-600 hover:text-[var(--primary)] hover:scale-110 transition-all shadow-[4px_4px_8px_rgba(163,177,198,0.4),-4px_-4px_8px_rgba(255,255,255,0.8)]" aria-label="LinkedIn"><div className="icon-linkedin text-lg"></div></a>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 font-extrabold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>About Corporation</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>Board of Directors</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>Right to Information (RTI)</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>Contact Directory</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 font-extrabold mb-4 uppercase text-sm tracking-wider">Policies</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>Terms of Use</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>Copyright Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-all flex items-center"><div className="icon-chevron-right text-xs mr-2 text-[var(--accent)]"></div>Accessibility Statement</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 font-extrabold mb-4 uppercase text-sm tracking-wider">Contact Info</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-600">
              <li className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[var(--clay-bg)] flex items-center justify-center mr-3 flex-shrink-0 shadow-[inset_2px_2px_4px_rgba(163,177,198,0.3),inset_-2px_-2px_4px_rgba(255,255,255,0.8)]"><div className="icon-map-pin text-[var(--primary)] text-sm"></div></div>
                <span className="mt-1">BELTRON Bhawan, Shastri Nagar,<br/>Patna - 800023, Bihar, India</span>
              </li>
              <li className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-[var(--clay-bg)] flex items-center justify-center mr-3 flex-shrink-0 shadow-[inset_2px_2px_4px_rgba(163,177,198,0.3),inset_-2px_-2px_4px_rgba(255,255,255,0.8)]"><div className="icon-phone text-[var(--primary)] text-sm"></div></div>
                <span>+91 612 2281814</span>
              </li>
              <li className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-[var(--clay-bg)] flex items-center justify-center mr-3 flex-shrink-0 shadow-[inset_2px_2px_4px_rgba(163,177,198,0.3),inset_-2px_-2px_4px_rgba(255,255,255,0.8)]"><div className="icon-mail text-[var(--primary)] text-sm"></div></div>
                <span>info@beltron.in</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="bg-[#e2eaf2] py-4 border-t border-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-gray-500">
          <p>© 2026 Bihar State Electronics Development Corporation Ltd. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-2 md:mt-0">
            <span>Last Updated: 28 May 2026</span>
            <span>Visitors: 1,245,890</span>
          </div>
        </div>
      </div>
    </footer>
  );
}