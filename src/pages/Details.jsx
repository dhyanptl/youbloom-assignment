import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { fetchPost, fetchComments } from "../services/api.js"

export default function DetailPage() {
  const { id } = useParams()
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([fetchPost(id), fetchComments(id)])
      .then(([p, c]) => { setPost(p); setComments(c) })
      .catch(() => setError("Failed to load post"))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="p-6">Loading...</p>
  if (error) return <p className="p-6 text-red-600">{error}</p>

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/" className="text-[15px] hover:underline hover:text-neutral-600">&larr; Back</Link>
      <h1 className="mt-2 text-xl font-bold">{post.title}</h1>
      <p className="mt-2">{post.body}</p>

      <h2 className="mt-4 font-semibold">Comments</h2>
      <ul className="mt-2 space-y-2">
        {comments.map(c => (
          <li key={c.id} className="rounded border p-2">
            <p className="text-sm font-bold">
              {c.name} <span className="text-xs text-gray-500">({c.email})</span>
            </p>
            <p className="text-sm">{c.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
