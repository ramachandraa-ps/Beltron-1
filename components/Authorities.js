function Authorities() {
  const leaders = [
    {
      name: "Samrat Choudhary",
      role: "Hon’ble Chief Minister, Bihar",
      image: "https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/46b6828e-8d2f-41c4-be15-4e72de5de5b2.jpeg"
    },
    {
      name: "Nitish Mishra",
      role: "Hon'ble I.T Minister, Bihar",
      image: "https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/db2c8f67-1ee5-4683-ac8d-6bf42abdd53e.png"
    },
    {
      name: "Kaushal Kishore , I.A.S",
      role: "Managing Director, B.S.E.D.C - BELTRON, Bihar",
      image: "https://app.trickle.so/storage/public/images/usr_143a0d6be0000001/d6a83e27-a5f9-4082-8a30-ecca2b31b551.jpeg"
    }
  ];

  return (
    <section className="py-20 bg-[var(--bg-body)]" data-name="authorities" data-file="components/Authorities.js">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-800">Our Esteemed Authorities</h2>
          <div className="w-16 h-2 bg-[var(--primary)] mx-auto mt-6 rounded-full shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1)]"></div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-10 md:gap-12 lg:gap-16">
          {leaders.map((leader, idx) => (
            <div key={idx} className="w-full sm:w-64 text-center group">
              <div className="relative w-44 h-44 md:w-52 md:h-52 mx-auto mb-8 rounded-[2.5rem] p-3 bg-[var(--clay-bg)] transition-transform duration-300 transform group-hover:-translate-y-3" style={{
                boxShadow: '8px 8px 16px rgba(163,177,198,0.4), -8px -8px 16px rgba(255,255,255,0.8)'
              }}>
                <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-[inset_4px_4px_8px_rgba(0,0,0,0.2),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{leader.name}</h3>
              <p className="text-sm font-bold text-gray-500 leading-relaxed px-4">{leader.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}