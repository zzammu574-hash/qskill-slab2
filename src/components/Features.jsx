const features = [
  {
    icon: '🎯',
    title: 'Industry-Aligned Curriculum',
    description: 'Built in partnership with top tech companies. Learn exactly what is needed to get hired.',
  },
  {
    icon: '🧑‍💻',
    title: 'Live Mentorship',
    description: '1-on-1 doubt sessions with experienced engineers from FAANG and top startups.',
  },
  {
    icon: '💼',
    title: 'Placement Guarantee',
    description: 'Get a job or get a full refund. Our placement team works until you land the offer.',
  },
  {
    icon: '🏆',
    title: 'Real Projects',
    description: 'Build production-grade projects that impress interviewers and strengthen your portfolio.',
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    description: 'Detailed dashboards to track your learning, assignments and interview readiness score.',
  },
  {
    icon: '🤝',
    title: 'Alumni Network',
    description: 'Join 1 lakh+ alumni working at Google, Amazon, Flipkart, and 850+ other companies.',
  },
]

export default function Features() {
  return (
    <section className="bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">Why Coding Ninjas</p>
          <h2 className="text-4xl font-black text-white mb-4">
            Everything you need to <span className="text-orange-500">succeed</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            We combine structured learning, expert mentorship and strong placement support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(f => (
            <div
              key={f.title}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-orange-500/40 transition-all"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
