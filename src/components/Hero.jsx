export default function Hero() {
  return (
    <section className="bg-black text-white py-20 px-4 text-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-950/20 via-black to-black pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-4">
          Restricted by opportunities?
        </p>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
          Get the tech career
          <br />
          <span className="text-white">you deserve.</span>{' '}
          <span className="text-orange-500">Faster.</span>
        </h1>
        <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          Structured coding courses that get you there faster with confidence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 shadow-lg shadow-orange-500/25">
            Explore Offerings ↓
          </button>
          <button className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all">
            Watch Demo
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { value: '1L+', label: 'Students Placed' },
            { value: '850+', label: 'Hiring Partners' },
            { value: '95%', label: 'Placement Rate' },
            { value: '28 LPA', label: 'Highest Package' },
          ].map(stat => (
            <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <p className="text-3xl font-black text-orange-400">{stat.value}</p>
              <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
