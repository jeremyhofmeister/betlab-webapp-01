import teamData from '@/data/team.json'

export default function Team() {
  return (
    <section id="team" className="section-padding bg-gray-50">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center fade-in-on-scroll">
          Our Team
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto fade-in-on-scroll">
          A multidisciplinary team of researchers, clinicians, and engineers working
          together to advance neuroendovascular care.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {teamData.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 text-center fade-in-on-scroll"
            >
              {/* Photo Placeholder */}
              <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-primary-600 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm leading-relaxed">{member.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

