'use client'

import { useState } from 'react'
import LinkedInEmbed from './LinkedInEmbed'
import updatesData from '@/data/updates.json'

export default function Updates() {
  const [useLinkedIn, setUseLinkedIn] = useState(true)

  return (
    <section id="updates" className="section-padding bg-white">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 text-center fade-in-on-scroll">
          Latest Updates
        </h2>

        {/* Toggle between LinkedIn and JSON */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border border-gray-200 p-1 bg-gray-50">
            <button
              onClick={() => setUseLinkedIn(true)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                useLinkedIn
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              LinkedIn Posts
            </button>
            <button
              onClick={() => setUseLinkedIn(false)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                !useLinkedIn
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Manual Updates
            </button>
          </div>
        </div>

        {useLinkedIn ? (
          <LinkedInEmbed />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {updatesData.map((update, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow fade-in-on-scroll"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <svg
                      className="w-6 h-6 text-primary-600"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{update.date}</p>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {update.title}
                </h3>
                <p className="text-gray-600 mb-4">{update.content}</p>
                {update.link && (
                  <a
                    href={update.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                  >
                    Read more →
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

