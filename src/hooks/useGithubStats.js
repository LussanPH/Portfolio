import { useEffect, useState } from 'react'
import snapshot from '../data/githubSnapshot.json'
import { profile } from '../data/profile.js'

const CACHE_KEY = 'github-stats'
// Repositórios que não devem aparecer como "último push".
const HIDDEN = [/fortespay/i]

let request

function summarize(user, repos) {
  const own = repos.filter((repo) => !repo.fork)
  const counts = {}
  for (const { language } of own) {
    if (language) counts[language] = (counts[language] || 0) + 1
  }
  const last = own
    .filter((repo) => repo.name !== profile.githubUser && !HIDDEN.some((re) => re.test(repo.name)))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0]

  return {
    publicRepos: user.public_repos,
    followers: user.followers,
    languages: Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count })),
    lastPush: last ? { repo: last.name, date: last.pushed_at, url: last.html_url } : snapshot.lastPush,
  }
}

async function getJson(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`GitHub ${response.status}`)
  return response.json()
}

async function loadStats() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) return JSON.parse(cached)
  } catch {
    // sem cache
  }
  const base = `https://api.github.com/users/${profile.githubUser}`
  const [user, repos] = await Promise.all([getJson(base), getJson(`${base}/repos?per_page=100`)])
  const stats = summarize(user, repos)
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(stats))
  } catch {
    // sem cache
  }
  return stats
}

export function useGithubStats() {
  const [state, setState] = useState({ stats: snapshot, live: false })

  useEffect(() => {
    let active = true
    // Uma única requisição, compartilhada por todos os componentes.
    request ??= loadStats()
    request
      .then((stats) => active && setState({ stats, live: true }))
      .catch(() => {}) // falha ou limite da API: mantém o snapshot
    return () => {
      active = false
    }
  }, [])

  return state
}
