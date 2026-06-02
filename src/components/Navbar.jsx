import { useState } from 'react'

const navItems = [
  {
    label: 'Job Bootcamp',
    submenu: ['Full Stack Development', 'Data Science', 'Machine Learning', 'DevOps'],
  },
  {
    label: 'IT Certifications',
    submenu: ['AWS Certified', 'Google Cloud', 'Azure', 'Kubernetes'],
  },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)

  return (
    <header className="bg-black text-white sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center font-bold text-white text-sm">
              CN
            </div>
            <span className="text-white font-semibold text-lg">
              coding<span className="text-orange-500">ninjas</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">
                  {item.label}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeMenu === item.label && (
                  <div className="absolute top-full left-0 bg-gray-900 border border-gray-700 rounded-lg shadow-xl min-w-48 py-2">
                    {item.submenu.map(sub => (
                      <a
                        key={sub}
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                      >
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm text-gray-300 hover:text-white transition-colors px-3 py-2">
              Login
            </button>
            <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors">
              Sign Up Free
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-800 py-4 space-y-2">
            {navItems.map(item => (
              <div key={item.label}>
                <p className="px-4 py-1 text-sm font-semibold text-orange-400">{item.label}</p>
                {item.submenu.map(sub => (
                  <a key={sub} href="#" className="block px-6 py-1.5 text-sm text-gray-400 hover:text-white">
                    {sub}
                  </a>
                ))}
              </div>
            ))}
            <div className="flex gap-3 px-4 pt-2">
              <button className="flex-1 border border-gray-600 text-white text-sm py-2 rounded-lg">Login</button>
              <button className="flex-1 bg-orange-500 text-white text-sm font-semibold py-2 rounded-lg">Sign Up Free</button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
