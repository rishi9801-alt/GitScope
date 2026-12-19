
import React, { useState } from 'react'

const API_BASE = 'http://127.0.0.1:8000/api/v1'

const StatCard = ({ label, value, icon }) => (
  <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
    <div className="text-gray-400 text-sm">{label}</div>
    <div className="flex items-center justify-between mt-3">
      <h3 className="text-2xl font-bold text-white">
        {Number(value || 0).toLocaleString()}
      </h3>
      <span className="text-2xl">{icon}</span>
    </div>
  </div>
)

const Home = () => {
  const [username, setUsername] = useState('')
  const [profile, setProfile] = useState(null)
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchDeveloper = async (e) => {
    e?.preventDefault()

    const searchUsername = username.trim()

    if (!searchUsername) {
      setError('Please enter a GitHub username.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setProfile(null)
      setAnalytics(null)

      const [profileResponse, analyticsResponse] = await Promise.all([
        fetch(`${API_BASE}/developers/${encodeURIComponent(searchUsername)}`),
        fetch(`${API_BASE}/developers/${encodeURIComponent(searchUsername)}/repositories`)
      ])

      if (!profileResponse.ok) {
        const result = await profileResponse.json()
        throw new Error(result.detail || 'Developer not found.')
      }

      if (!analyticsResponse.ok) {
        const result = await analyticsResponse.json()
        throw new Error(result.detail || 'Unable to load repository analytics.')
      }

      const [profileData, analyticsData] = await Promise.all([
        profileResponse.json(),
        analyticsResponse.json()
      ])

      setProfile(profileData)
      setAnalytics(analyticsData)

    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const languages = Object.entries(
    analytics?.language_distribution || {}
  ).sort((a, b) => b[1] - a[1])

  const maxLanguageCount = Math.max(
    ...languages.map(([, count]) => count),
    1
  )

  return (
    <main className="min-h-screen bg-[#080b12] text-white px-5 pt-28 pb-10 md:px-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold mb-3">
            <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
            DEVELOPER INTELLIGENCE PLATFORM
          </div>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            Explore <span className="text-blue-400">GitHub</span>
            <br />
            Developers.
          </h1>

          <p className="text-gray-400 mt-4 max-w-xl">
            Discover developer profiles, analyze repositories and
            understand coding activity with GitScope.
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={fetchDeveloper}
          className="bg-[#111827] border border-gray-800 rounded-2xl p-3 flex flex-col sm:flex-row gap-3 max-w-3xl"
        >
          <input
            type="text"
            placeholder="Enter GitHub username (e.g. torvalds)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="flex-1 bg-transparent px-4 py-3 outline-none text-white placeholder-gray-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-7 py-3 rounded-xl font-semibold transition"
          >
            {loading ? 'Analyzing...' : 'Analyze Developer'}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="mt-5 max-w-3xl p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-12 text-center text-gray-400">
            Fetching developer intelligence...
          </div>
        )}

        {/* Dashboard */}
        {profile && analytics && !loading && (
          <div className="mt-12 space-y-8">

            {/* Profile */}
            <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">

                <img
                  src={profile.avatar_url}
                  alt={`${profile.username}'s avatar`}
                  className="w-28 h-28 rounded-2xl border border-gray-700"
                />

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl md:text-3xl font-bold">
                    {profile.name || profile.username}
                  </h2>

                  <p className="text-blue-400 mt-1">
                    @{profile.username}
                  </p>

                  <p className="text-gray-400 mt-3">
                    {profile.bio || 'No public bio available.'}
                  </p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-sm text-gray-400">
                    {profile.location && <span>📍 {profile.location}</span>}
                    {profile.company && <span>🏢 {profile.company}</span>}
                  </div>

                  <a
                    href={profile.profile_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-5 text-sm text-blue-400 hover:text-blue-300"
                  >
                    View GitHub Profile ↗
                  </a>
                </div>
              </div>
            </section>

            {/* Developer Stats */}
            <section>
              <h3 className="text-xl font-bold mb-5">Developer Overview</h3>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Repositories" value={analytics.total_repositories} icon="📁" />
                <StatCard label="Total Stars" value={analytics.total_stars} icon="⭐" />
                <StatCard label="Total Forks Received" value={analytics.total_forks} icon="🍴" />
                <StatCard label="Followers" value={profile.followers} icon="👥" />
              </div>
            </section>

            {/* Repository Analytics */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-6">Repository Breakdown</h3>

                <div className="space-y-5">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Original repositories</span>
                    <span className="font-semibold">{analytics.original_repositories}</span>
                  </div>

                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{
                        width: `${analytics.total_repositories
                          ? analytics.original_repositories / analytics.total_repositories * 100
                          : 0}%`
                      }}
                    />
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">Forked repositories</span>
                    <span className="font-semibold">{analytics.fork_repositories}</span>
                  </div>

                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-500 rounded-full"
                      style={{
                        width: `${analytics.total_repositories
                          ? analytics.fork_repositories / analytics.total_repositories * 100
                          : 0}%`
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-800">
                  <div>
                    <p className="text-gray-500 text-sm">Original repo stars</p>
                    <p className="text-xl font-bold mt-1">
                      {analytics.original_stars.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Fork repo stars</p>
                    <p className="text-xl font-bold mt-1">
                      {analytics.fork_stars.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-6">Language Distribution</h3>

                {languages.length === 0 ? (
                  <p className="text-gray-500">No language data available.</p>
                ) : (
                  <div className="space-y-5">
                    {languages.slice(0, 8).map(([language, count]) => (
                      <div key={language}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-300">{language}</span>
                          <span className="text-gray-400">{count} repos</span>
                        </div>

                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{
                              width: `${count / maxLanguageCount * 100}%`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Top Repositories */}
            <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">Repositories</h3>
                <span className="text-sm text-gray-500">
                  {analytics.repositories.length} repositories
                </span>
              </div>

              <div className="space-y-3">
                {[...analytics.repositories]
                  .sort((a, b) => b.stargazers_count - a.stargazers_count)
                  .slice(0, 10)
                  .map((repo) => (
                    <a
          key={repo.github_id}
          href={repo.html_url || `https://github.com/${profile.username}/${repo.name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block border border-gray-800 rounded-xl p-4 hover:border-blue-500/50 hover:bg-gray-800/30 transition cursor-pointer"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-semibold text-blue-400 break-all">
                {repo.name} ↗
              </h4>

              <p className="text-sm text-gray-400 mt-2">
                {repo.description || 'No description available.'}
              </p>
            </div>

            <div className="flex gap-4 text-sm text-gray-400 shrink-0">
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
            </div>
          </div>

          <div className="flex gap-3 mt-3 text-xs text-gray-500">
            <span>{repo.language || 'Unknown language'}</span>
            {repo.is_fork && <span>Fork</span>}
          </div>
        </a>
                  ))}
              </div>
            </section>

          </div>
        )}

        {/* Empty State */}
        {!profile && !loading && !error && (
          <div className="mt-20 text-center">
            <div className="text-5xl mb-5">⌘</div>
            <h2 className="text-xl font-semibold text-gray-300">
              Developer intelligence starts here.
            </h2>
            <p className="text-gray-500 mt-2">
              Search a GitHub username to explore their profile and repositories.
            </p>
          </div>
        )}

      </div>
    </main>
  )
}

export default Home
