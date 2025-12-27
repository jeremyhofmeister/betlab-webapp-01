export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              Brain Endovascular Therapeutics R&D Lab
            </h3>
            <p className="text-sm leading-relaxed">
              Advancing neuroendovascular innovation through cutting-edge research
              in AI, robotics, and patient-specific modeling.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Affiliation</h3>
            <p className="text-sm mb-2">
              <strong>University of Geneva (UNIGE)</strong>
            </p>
            <p className="text-sm mb-2">
              <strong>Geneva University Hospitals (HUG)</strong>
            </p>
            <p className="text-sm text-gray-400">
              Geneva, Switzerland
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#updates" className="hover:text-white transition-colors">
                  Updates
                </a>
              </li>
              <li>
                <a href="#research" className="hover:text-white transition-colors">
                  Research
                </a>
              </li>
              <li>
                <a href="#publications" className="hover:text-white transition-colors">
                  Publications
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-white transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {new Date().getFullYear()} Brain Endovascular Therapeutics R&D Lab.
              All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a
                href="https://www.linkedin.com/company/brain-endovascular-therapeutics/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="#contact"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#contact"
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

