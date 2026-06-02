export default function CTA() {
  return (
    <section className="bg-black py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-red-500 rounded-3xl p-10 text-center relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full"
                style={{ left: `${(i * 17) % 100}%`, top: `${(i * 23) % 100}%` }}
              />
            ))}
          </div>

          <div className="relative">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Start your journey today
            </h2>
            <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
              Join 1 lakh+ students who transformed their careers with Coding Ninjas. 
              First class is free — no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 font-bold px-8 py-4 rounded-xl text-lg hover:bg-orange-50 transition-all hover:scale-105">
                Get Started Free
              </button>
              <button className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl text-lg hover:bg-white/10 transition-all">
                Talk to Counsellor
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
