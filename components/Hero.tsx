export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-50"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 800"
        >
          <defs>
            <pattern
              id="vessel-pattern"
              x="0"
              y="0"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M20,50 Q50,30 80,50 T140,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-primary-600"
              />
              <path
                d="M20,70 Q50,90 80,70 T140,70"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-primary-600"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vessel-pattern)" />
        </svg>
      </div>

      <div className="container-max section-padding relative z-10 text-center">
        <div className="max-w-4xl mx-auto fade-in-on-scroll">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Brain Endovascular
            <br />
            <span className="text-primary-600">Therapeutics R&D Lab</span>
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-700 mb-4 font-light">
            Advancing neuroendovascular innovation
          </p>
          <p className="text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Through AI, robotics, brain vessel modeling, and simulation research
            to improve patient outcomes and advance interventional neuroradiology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#contact"
              className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg shadow-lg hover:bg-primary-700 transform hover:scale-105 transition-all duration-200 w-full sm:w-auto text-center"
            >
              Collaborate
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 transform hover:scale-105 transition-all duration-200 w-full sm:w-auto text-center"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-primary-600"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

