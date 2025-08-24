const BASE = "https://jsonplaceholder.typicode.com"

export async function fetchPosts() {
  const res = await fetch(`${BASE}/posts`)
  if (!res.ok) throw new Error("Failed to fetch posts")
  return res.json()
}

export async function fetchPost(id) {
  const res = await fetch(`${BASE}/posts/${id}`)
  if (!res.ok) throw new Error("Failed to fetch post")
  return res.json()
}

export async function fetchComments(id) {
  const res = await fetch(`${BASE}/posts/${id}/comments`)
  if (!res.ok) throw new Error("Failed to fetch comments")
  return res.json()
}
