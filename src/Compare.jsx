
import React, { useState } from 'react'

const API_BASE = 'http://127.0.0.1:8000/api/v1'

const formatNumber = (value) =>
  Number(value || 0).toLocaleString()

const ProfileCard = ({ profile, analytics }) => (
  <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
    <div className="flex items-center gap-4">
      <img
        src={profile.avatar_url}
        alt={profile.username}
        className="w-16 h-16 rounded-xl border border-gray-700"
      />
      <div className="min-w-0">
        <h3 className="text-xl font-bold truncate">
          {profile.name || profile.username}
        </h3>
        <p className="text-blue-400">@{profile.username}</p>
      </div>
    </div>

    <p className="text-gray-400 text-sm mt-4">
      {profile.bio || 'No public bio available.'}
    </p>

    <div className="grid grid-cols-2 gap-3 mt-6">
      {[
        ['Followers', profile.followers],
        ['Repositories', analytics.total_repositories],
        ['Total Stars', analytics.total_stars],
        ['Total Forks', analytics.total_forks]
      ].map(([label, value]) => (
        <div key={label} className="bg-[#080b12] rounded-xl p-4">
          <p className="text-xs text-gray-500">{label}</p>
          <p className="text-xl font-bold mt-2">
            {formatNumber(value)}
          </p>
        </div>
      ))}
    </div>

    <a
      href={profile.profile_url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-5 text-sm text-blue-400 hover:text-blue-300"
    >
      View GitHub Profile ↗
    </a>
  </div>
)

const Compare = () => {
  const [username1, setUsername1] = useState('')
  const [username2, setUsername2] = useState('')
  const [comparison, setComparison] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCompare = async (e) => {
    e.preventDefault()

    const user1 = username1.trim()
    const user2 = username2.trim()

    if (!user1 || !user2) {
      setError('Enter both GitHub usernames.')
      return
    }

    if (user1.toLowerCase() === user2.toLowerCase()) {
      setError('Enter two different GitHub usernames.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setComparison(null)

      const response = await fetch(
        `${API_BASE}/developers/compare/${encodeURIComponent(user1)}/${encodeURIComponent(user2)}`
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.detail || 'Comparison failed.')
      }

      setComparison(result)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const metrics = comparison ? [
    {
      label: 'Followers',
      first: comparison.developer_1.followers,
      second: comparison.developer_2.followers
    },
    {
      label: 'Repositories',
      first: comparison.developer_1_analytics.total_repositories,
      second: comparison.developer_2_analytics.total_repositories
    },
    {
      label: 'Total Stars',
      first: comparison.developer_1_analytics.total_stars,
      second: comparison.developer_2_analytics.total_stars
    },
    {
      label: 'Total Forks Received',
      first: comparison.developer_1_analytics.total_forks,
      second: comparison.developer_2_analytics.total_forks
    }
  ] : []

  return (
    <main className="min-h-screen bg-[#080b12] text-white px-5 pt-28 pb-10 md:px-10">
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <p className="text-blue-400 text-sm font-semibold mb-3">
            DEVELOPER COMPARISON
          </p>

          <h1 className="text-3xl md:text-5xl font-bold">
            Compare <span className="text-blue-400">Developers.</span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-xl">
            Compare GitHub developers through their repositories,
            followers, stars and development statistics.
          </p>
        </div>

        <form
          onSubmit={handleCompare}
          className="bg-[#111827] border border-gray-800 rounded-2xl p-5 md:p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={username1}
              onChange={(e) => setUsername1(e.target.value)}
              placeholder="First developer (e.g. torvalds)"
              className="bg-[#080b12] border border-gray-700 rounded-xl px-4 py-4 outline-none focus:border-blue-500"
            />

            <input
              type="text"
              value={username2}
              onChange={(e) => setUsername2(e.target.value)}
              placeholder="Second developer (e.g. octocat)"
              className="bg-[#080b12] border border-gray-700 rounded-xl px-4 py-4 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full md:w-auto bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-8 py-3 rounded-xl font-semibold transition"
          >
            {loading ? 'Comparing...' : 'Compare Developers'}
          </button>
        </form>

        {error && (
          <div className="mt-5 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
            {error}
          </div>
        )}

        {loading && (
          <p className="text-center text-gray-400 mt-12">
            Analyzing both developers...
          </p>
        )}

        {comparison && !loading && (
          <div className="mt-10 space-y-8">

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProfileCard
                profile={comparison.developer_1}
                analytics={comparison.developer_1_analytics}
              />

              <ProfileCard
                profile={comparison.developer_2}
                analytics={comparison.developer_2_analytics}
              />
            </section>

            <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-6">
                Performance Comparison
              </h2>

              <div className="space-y-7">
                {metrics.map((metric) => {
                  const first = Number(metric.first || 0)
                  const second = Number(metric.second || 0)
                  const max = Math.max(first, second, 1)

                  return (
                    <div key={metric.label}>
                      <div className="flex justify-between mb-3 text-sm">
                        <span className="text-gray-300">
                          {metric.label}
                        </span>
                        <span className="text-gray-500">
                          {formatNumber(first)} vs {formatNumber(second)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${first / max * 100}%` }}
                          />
                        </div>

                        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-violet-500 rounded-full"
                            style={{ width: `${second / max * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-5">
                Repository Insights
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    profile: comparison.developer_1,
                    analytics: comparison.developer_1_analytics
                  },
                  {
                    profile: comparison.developer_2,
                    analytics: comparison.developer_2_analytics
                  }
                ].map(({ profile, analytics }) => (
                  <div key={profile.username}>
                    <h3 className="font-semibold text-blue-400 mb-4">
                      @{profile.username}
                    </h3>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Original repositories</span>
                        <span>{formatNumber(analytics.original_repositories)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-400">Forked repositories</span>
                        <span>{formatNumber(analytics.fork_repositories)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-400">Original repo stars</span>
                        <span>{formatNumber(analytics.original_stars)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-400">Fork repo stars</span>
                        <span>{formatNumber(analytics.fork_stars)}</span>
                      </div>

                      <div className="pt-3 border-t border-gray-800">
                        <span className="text-gray-400">Most starred repository</span>
                        <p className="font-medium mt-1 break-all">
                          {analytics.most_starred_repository || 'Not available'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-5">
                Language Comparison
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    profile: comparison.developer_1,
                    languages: comparison.developer_1_analytics.language_distribution
                  },
                  {
                    profile: comparison.developer_2,
                    languages: comparison.developer_2_analytics.language_distribution
                  }
                ].map(({ profile, languages }) => (
                  <div key={profile.username}>
                    <h3 className="font-semibold text-blue-400 mb-4">
                      @{profile.username}
                    </h3>

                    {Object.entries(languages || {})
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 6)
                      .map(([language, count]) => (
                        <div
                          key={language}
                          className="flex justify-between py-2 border-b border-gray-800 text-sm"
                        >
                          <span className="text-gray-300">{language}</span>
                          <span className="text-gray-400">
                            {count} repositories
                          </span>
                        </div>
                      ))}

                    {Object.keys(languages || {}).length === 0 && (
                      <p className="text-gray-500 text-sm">
                        No language data available.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

          </div>
        )}

      </div>
    </main>
  )
}

export default Compare
