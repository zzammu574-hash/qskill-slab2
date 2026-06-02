const footerLinks = {
  'Courses': ['Full Stack Dev', 'Data Science', 'DevOps', 'Machine Learning', 'Competitive Programming'],
  'Certifications': ['AWS', 'Google Cloud', 'Azure', 'Kubernetes', 'Docker'],
  'Company': ['About Us', 'Careers', 'Blog', 'Press', 'Contact'],
  'Support': ['Help Center', 'Community', 'Privacy Policy', 'Terms of Service', 'Refund Policy'],
}

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center font-bold text-white text-sm">
                CN
              </div>
              <span className="text-white font-semibold text-lg">
                coding<span className="text-orange-500">ninjas</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Empowering the next generation of tech professionals with world-class education.
            </p>
            <div className="flex gap-3">
              {['𝕏', 'in', 'f', '▶'].map(icon => (
                <button key={icon} className="w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors text-sm font-bold flex items-center justify-center">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4 text-sm">{category}</h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Coding Ninjas. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Clone built with React + Tailwind CSS for QSkill Internship
          </p>
        </div>
      </div>
    </footer>
  )
}
