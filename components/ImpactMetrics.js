function ImpactMetrics() {
  const chartRef = React.useRef(null);
  const chartInstance = React.useRef(null);

  React.useEffect(() => {
    if (chartRef.current && window.Chart) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new window.Chart(ctx, {
        type: 'line',
        data: {
          labels: ['2022', '2023', '2024', '2025', '2026'],
          datasets: [{
            label: 'Departments Digitized',
            data: [12, 19, 35, 48, 62],
            borderColor: '#0f4c81',
            backgroundColor: 'rgba(15, 76, 129, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true, grid: { borderDash: [5, 5] } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  const metrics = [
    { label: "Active Projects", value: "140+", icon: "laptop" },
    { label: "IT Professionals Deployed", value: "15,000+", icon: "users" },
    { label: "Tenders Processed (YTD)", value: "342", icon: "file-text" },
    { label: "Citizen Transactions", value: "2.5M+", icon: "activity" }
  ];

  return (
    <section className="py-16 bg-[var(--bg-body)]" data-name="metrics" data-file="components/ImpactMetrics.js">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <div className="w-full lg:w-1/2 pr-0 lg:pr-8">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-gray-800 leading-tight">Driving E-Governance <br/><span className="text-[var(--primary)]">at Scale</span></h2>
            <p className="text-gray-600 mb-10 font-medium text-lg leading-relaxed">
              BELTRON serves as the nodal agency for implementing transparent, efficient, and secure IT infrastructure across the State of Bihar, ensuring digital empowerment for every citizen.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {metrics.map((m, i) => (
                <div key={i} className="card p-6 border-none rounded-3xl">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[var(--clay-bg)]" style={{
                    boxShadow: 'inset 4px 4px 8px rgba(163,177,198,0.4), inset -4px -4px 8px rgba(255,255,255,0.8)'
                  }}>
                    <div className={`icon-${m.icon} text-2xl text-[var(--accent)]`}></div>
                  </div>
                  <div className="text-3xl font-black text-gray-800 mb-2">{m.value}</div>
                  <div className="text-sm text-gray-500 font-bold">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
            <div className="card p-8 h-[450px] flex flex-col rounded-[2.5rem]">
              <h3 className="text-xl font-bold mb-6 text-gray-700 bg-white/50 inline-block px-4 py-2 rounded-2xl w-max" style={{
                boxShadow: 'inset 2px 2px 5px rgba(255,255,255,1), 2px 2px 5px rgba(163,177,198,0.2)'
              }}>Digital Adoption Trend</h3>
              <div className="flex-grow relative w-full h-full bg-white/30 rounded-3xl p-4" style={{
                boxShadow: 'inset 4px 4px 8px rgba(163,177,198,0.3), inset -4px -4px 8px rgba(255,255,255,0.8)'
              }}>
                <canvas ref={chartRef}></canvas>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}