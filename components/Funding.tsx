import fundingData from '@/data/funding.json'

export default function Funding() {
  return (
    <section id="funding" className="section-padding bg-white">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center fade-in-on-scroll">
          Funding & Partners
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto fade-in-on-scroll">
          We are grateful for the support of our funding partners and collaborators.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {fundingData.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-6 lg:p-8 border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all duration-300 fade-in-on-scroll text-center"
            >
              {/* Logo Placeholder */}
              <div className="w-32 h-32 bg-white border-2 border-gray-300 rounded-lg mx-auto mb-6 flex items-center justify-center">
                <span className="text-gray-400 text-sm font-medium">
                  {item.name}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.name}</h3>
              {item.description && (
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
              )}
              {item.period && (
                <p className="text-primary-600 font-medium text-sm">{item.period}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

