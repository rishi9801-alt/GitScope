
import React from 'react'

const Contact = () => {
  return (
    <main className="min-h-screen bg-[#080b12] text-white px-5 pt-28 pb-16 md:px-10">
      <div className="max-w-4xl mx-auto">

        <p className="text-blue-400 text-sm font-semibold mb-3">
          GET IN TOUCH
        </p>

        <h1 className="text-3xl md:text-5xl font-bold">
          Let's <span className="text-blue-400">Connect.</span>
        </h1>

        <p className="text-gray-400 mt-4 max-w-xl">
          Interested in technology, software development or cybersecurity?
          Connect with me through my professional profiles.
        </p>

        <section className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-7">
          <h2 className="text-2xl font-bold">
            Rishav Raj
          </h2>

          <p className="text-gray-400 mt-2">
            Computer Science & Cybersecurity Student
          </p>

          <div className="flex flex-wrap gap-4 mt-7">
            <a
              href="mailto:rishav9520@gmail.com"
              className="block mt-4 text-blue-400 hover:text-blue-300 transition"
            >
              ✉ rishav9520@gmail.com
            </a>
            <a
              href="https://github.com/rishi9801-alt"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold transition"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/rishav-raj-a6a764324/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-700 hover:border-blue-500 px-6 py-3 rounded-xl font-semibold transition"
            >
              LinkedIn ↗
            </a>

          </div>
        </section>

      </div>
    </main>
  )
}

export default Contact
