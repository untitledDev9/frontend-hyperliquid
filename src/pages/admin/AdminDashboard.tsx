import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function AdminDashboard() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<'checking' | 'ok' | 'denied'>(
    'checking',
  )
  const [message, setMessage] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) {
      navigate('/sharp/login', { replace: true })
      return
    }

    fetch(`${API_URL}/api/admin/check`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('unauthorized')
        const data = await res.json()
        setMessage(data.message)
        setStatus('ok')
      })
      .catch(() => {
        localStorage.removeItem('admin_token')
        setStatus('denied')
        navigate('/sharp/login', { replace: true })
      })
  }, [navigate])

  function handleLogout() {
    localStorage.removeItem('admin_token')
    navigate('/sharp/login', { replace: true })
  }

  if (status !== 'ok') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-950">
        <p className="text-sm text-neutral-500">Checking access…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-950 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-white">
            Admin dashboard
          </h1>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-neutral-300 transition-colors hover:bg-white/5"
          >
            Log out
          </button>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-sm text-emerald-400">{message}</p>
          <p className="mt-2 text-sm text-neutral-500">
            This is a placeholder page — the gate (login + token check) is
            live and working. Build out the rest of the dashboard here.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
