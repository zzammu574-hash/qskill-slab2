const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'SDE at Amazon',
    package: '32 LPA',
    avatar: 'RS',
    color: 'bg-orange-500',
    quote: 'Coding Ninjas completely transformed my career. The structured curriculum and mock interviews prepared me for every round at Amazon. Got the offer in 4 months!',
  },
  {
    name: 'Priya Patel',
    role: 'Data Scientist at Flipkart',
    package: '24 LPA',
    avatar: 'PP',
    color: 'bg-blue-500',
    quote: 'The Data Science bootcamp was exactly what I needed. The live mentorship sessions and capstone projects made my portfolio stand out in every interview.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Full Stack Developer at Razorpay',
    package: '28 LPA',
    avatar: 'AM',
    color: 'bg-green-500',
    quote: 'From zero coding knowledge to a 28 LPA offer in 6 months. The placement team never gave up on me. This is genuinely the best investment I made.',
  },
  {
    name: 'Sneha Reddy',
    role: 'Cloud Engineer at Infosys',
    package: '18 LPA',
    avatar: 'SR',
    color: 'bg-purple-500',
    quote: 'The AWS certification track is top-notch. The practice exams are almost identical to the real test. Cleared SAA-C03 in my first attempt!',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-gray-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">Success Stories</p>
          <h2 className="text-4xl font-black text-white mb-4">
            Students who made it <span className="text-orange-500">big</span>
          </h2>
          <p className="text-gray-400 text-lg">Real stories from real students placed at top companies.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {testimonials.map(t => (
            <div
              key={t.name}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-orange-500/30 transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`${t.color} w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-bold">{t.name}</p>
                  <p className="text-gray-400 text-sm">{t.role}</p>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-semibold mt-1 inline-block">
                    Package: {t.package}
                  </span>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed italic">"{t.quote}"</p>
              <div className="flex gap-0.5 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-orange-400 text-sm">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
