
import React from 'react'

const About = () => {
  return (
    <main className="min-h-screen bg-[#080b12] text-white px-5 pt-28 pb-16 md:px-10">
      <div className="max-w-5xl mx-auto">

        <p className="text-blue-400 text-sm font-semibold mb-3">
          ABOUT THE PROJECT
        </p>

        <h1 className="text-3xl md:text-5xl font-bold">
          About <span className="text-blue-400">GitScope.</span>
        </h1>

        <p className="text-gray-400 mt-5 max-w-2xl leading-relaxed">
          GitScope is a GitHub Developer Intelligence Platform designed
          to explore developer profiles, analyze repositories, and compare
          developers through meaningful statistics.
        </p>

        <section className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-7 md:p-9">
          <h2 className="text-2xl font-bold mb-4">
            What is GitScope?
          </h2>

          <p className="text-gray-400 leading-relaxed">
            GitScope makes it easier to understand a developer's public
            GitHub presence. Users can search for GitHub developers,
            explore profile information, examine repository statistics,
            discover programming language distribution, and compare
            two developers side by side.
          </p>

          <p className="text-gray-400 leading-relaxed mt-4">
            The platform retrieves public information through the GitHub
            REST API and presents it through an interactive dashboard.
            Its goal is to make developer research and repository
            exploration simpler and more accessible.
          </p>
        </section>

        <section className="mt-7">
          <h2 className="text-2xl font-bold mb-5">
            Key Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {[
              {
                title: 'Developer Search',
                description: 'Find GitHub developers and explore their public profiles.'
              },
              {
                title: 'Repository Analytics',
                description: 'Analyze repositories, stars, forks, and programming languages.'
              },
              {
                title: 'Developer Comparison',
                description: 'Compare two developers using their GitHub statistics.'
              },
              {
                title: 'Visual Dashboard',
                description: 'Understand developer information through organized statistics and visual insights.'
              }
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-[#111827] border border-gray-800 rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-blue-400">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        <section className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-7">
          <h2 className="text-2xl font-bold mb-5">
            Technology Stack
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              'React',
              'Tailwind CSS',
              'Python',
              'FastAPI',
              'GitHub REST API',
              'JavaScript'
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-lg bg-[#080b12] border border-gray-700 text-gray-300 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <p className="text-gray-500 text-sm text-center mt-10">
          Built to make GitHub developer insights easier to explore.
        </p>

      </div>
    </main>
  )
}

export default About
