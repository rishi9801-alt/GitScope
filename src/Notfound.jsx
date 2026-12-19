
import React from 'react'
import { Link } from 'react-router-dom'

const Notfound = () => {
  return (
    <main className="min-h-screen bg-[#080b12] text-white flex flex-col items-center justify-center text-center px-6 pt-20">

      <h1 className="text-8xl font-bold text-blue-500">
        404
      </h1>

      <h2 className="text-2xl md:text-3xl font-bold mt-5">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-4 max-w-md leading-relaxed">
        The page you're looking for doesn't exist or may have been moved.
        Let's get you back to exploring GitHub developers.
      </p>

      <Link
        to="/"
        className="mt-8 bg-blue-600 hover:bg-blue-500 px-7 py-3 rounded-xl font-semibold transition"
      >
        Back to Home →
      </Link>

    </main>
  )
}

export default Notfound
