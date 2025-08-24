import { Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "./context/AuthContext.jsx"
import LoginPage from "./pages/Login.jsx"
import MainPage from "./pages/Main.jsx"
import DetailPage from "./pages/Details.jsx"

function Private({ children }) {
  const { isAuthed } = useAuth()
  return isAuthed ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Private><MainPage /></Private>} />
        <Route path="/posts/:id" element={<Private><DetailPage /></Private>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
