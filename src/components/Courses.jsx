const courses = [
  {
    tag: 'Job Bootcamp',
    title: 'Full Stack Web Development',
    description: 'Master MERN stack with real-world projects and guaranteed placement support.',
    duration: '6 Months',
    level: 'Beginner to Pro',
    price: '₹1,49,000',
    badge: '🔥 Most Popular',
    color: 'from-orange-500 to-red-500',
  },
  {
    tag: 'Job Bootcamp',
    title: 'Data Science & ML',
    description: 'Python, ML algorithms, deep learning, and hands-on capstone projects.',
    duration: '6 Months',
    level: 'Beginner to Pro',
    price: '₹1,49,000',
    badge: '⭐ Top Rated',
    color: 'from-blue-500 to-purple-500',
  },
  {
    tag: 'Job Bootcamp',
    title: 'DevOps & Cloud',
    description: 'AWS, Docker, Kubernetes, CI/CD pipelines with live industry projects.',
    duration: '4 Months',
    level: 'Intermediate',
    price: '₹99,000',
    badge: '🚀 Trending',
    color: 'from-green-500 to-teal-500',
  },
  {
    tag: 'IT Certification',
    title: 'AWS Solutions Architect',
    description: 'Prepare for the AWS SAA-C03 exam with mock tests and expert mentors.',
    duration: '2 Months',
    level: 'Intermediate',
    price: '₹19,999',
    badge: '✅ Certified Path',
    color: 'from-yellow-500 to-orange-400',
  },
  {
    tag: 'IT Certification',
    title: 'Google Cloud Professional',
    description: 'GCP core services, architecture patterns and certification prep.',
    duration: '2 Months',
    level: 'Intermediate',
    price: '₹19,999',
    badge: '☁️ Cloud Track',
    color: 'from-sky-500 to-blue-500',
  },
  {
    tag: 'Placement Track',
    title: 'Competitive Programming',
    description: 'DSA, problem solving and interview prep for top product companies.',
    duration: '3 Months',
    level: 'Beginner to Pro',
    price: '₹29,999',
    badge: '💡 Interview Prep',
    color: 'from-pink-500 to-rose-500',
  },
]

export default function Courses() {
  return (
    <section className="bg-gray-950 py-20 px-4" id="courses">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">Our Offerings</p>
          <h2 className="text-4xl font-black text-white mb-4">
            Courses built for <span className="text-orange-500">real jobs</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Every course is designed with hiring managers to ensure you learn exactly what the industry demands.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <div
              key={course.title}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-orange-500/50 transition-all hover:-translate-y-1 group"
            >
              {/* Top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${course.color}`} />

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-orange-400 bg-orange-400/10 px-2 py-1 rounded-full">
                    {course.tag}
                  </span>
                  <span className="text-xs text-gray-400">{course.badge}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{course.description}</p>

                <div className="flex gap-4 text-xs text-gray-500 mb-5">
                  <span>⏱ {course.duration}</span>
                  <span>📈 {course.level}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-white font-bold text-lg">{course.price}</span>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
