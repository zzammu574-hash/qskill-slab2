const companies = [
  'Google', 'Amazon', 'Microsoft', 'Flipkart', 'Razorpay',
  'PhonePe', 'Zomato', 'Swiggy', 'Uber', 'Atlassian',
  'Adobe', 'Salesforce', 'Paytm', 'CRED', 'Meesho',
]

export default function Companies() {
  return (
    <section className="bg-black py-16 px-4 border-y border-gray-800">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-gray-400 text-sm font-semibold uppercase tracking-widest mb-10">
          Our students work at 850+ companies including
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {companies.map(company => (
            <div
              key={company}
              className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-3 text-gray-300 font-semibold text-sm hover:border-orange-500/50 hover:text-white transition-all"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
