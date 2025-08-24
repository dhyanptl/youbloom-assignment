import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext.jsx"
import { isValidPhone } from "../utils/validation.js"

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError("")

    if (!isValidPhone(phone)) {
      setError("Phone must be in format +254712345678")
      return
    }

    if (phone === "+254712345678") {
      login()
      navigate("/")
    } else {
      setError("Invalid number [enter +254712345678]")
    }
  }

  
  return (
    <div className="flex h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="w-80 space-y-3 rounded-xl border p-5 shadow">
        <h1 className="text-lg font-bold">Login</h1>
        <input
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="+254712345678"
          className="w-full rounded border px-2 py-1"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded bg-blue-600 py-2 text-white hover:cursor-pointer hover:bg-blue-700">Login</button>
      </form>
    </div>
  )
}
