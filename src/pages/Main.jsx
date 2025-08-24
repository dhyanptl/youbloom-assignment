import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext.jsx"
import { fetchPosts } from "../services/api.js"

export default function MainPage() {
  const { logout } = useAuth()
  const [posts, setPosts] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch(() => setError("Failed to load posts"))
      .finally(() => setLoading(false))
  }, [])

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.body.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-4 flex justify-between">
        <h1 className="text-xl font-bold">Posts</h1>
        <button onClick={logout} className="text-[15px] hover:underline hover:text-red-600 hover:cursor-pointer">Logout</button>
      </div>

      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
        className="mb-4 w-full rounded border px-2 py-1"
      />

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="space-y-2">
          {filtered.map(p => (
            <Link key={p.id} to={`/posts/${p.id}`} className="block rounded border p-3 hover:bg-gray-50">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{p.body}</p>
            </Link>
          ))}
          {filtered.length === 0 && <p>No results found</p>}
        </div>
      )}
    </div>
  )
}
