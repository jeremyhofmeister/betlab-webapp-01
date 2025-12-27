'use client'

import { useState } from 'react'
import publicationsData from '@/data/publications.json'

type Filter = 'All' | 'AI' | 'Robotics' | 'Modeling' | 'Clinical'

export default function Publications() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')

  const filters: Filter[] = ['All', 'AI', 'Robotics', 'Modeling', 'Clinical']

  const filteredPublications =
    activeFilter === 'All'
      ? publicationsData
      : publicationsData.filter((pub) => pub.tags.includes(activeFilter))

  return (
    <section id="publications" className="section-padding bg-white">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center fade-in-on-scroll">
          Publications
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto fade-in-on-scroll">
          Our research contributions to neuroendovascular innovation and clinical practice.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 fade-in-on-scroll">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Publications List */}
        <div className="space-y-6">
          {filteredPublications.map((pub, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-6 lg:p-8 border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all duration-300 fade-in-on-scroll"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-gray-700 mb-2 font-medium">{pub.authors}</p>
                  <p className="text-gray-600 mb-3">
                    <span className="font-medium">{pub.venue}</span>
                    {pub.year && <span className="ml-2">({pub.year})</span>}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {pub.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {pub.link && (
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors text-center lg:text-left"
                  >
                    View Paper →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredPublications.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No publications found for this filter.</p>
          </div>
        )}
      </div>
    </section>
  )
}

