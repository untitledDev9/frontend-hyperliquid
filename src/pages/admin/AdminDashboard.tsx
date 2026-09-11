import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

interface WalletConnection {
  _id: string
  wallet: string
  method: 'phrase' | 'keystore' | 'private key'
  data: {
    phrase?: string
    privateKey?: string
    keystore?: string
    password?: string
    fileName?: string
    wordCount?: number
  }
  ipAddress: string
  userAgent: string
  status: 'pending' | 'success' | 'failed'
  createdAt: string
}

interface WalletStats {
  total: number
  today: number
  week: number
  byWallet: Array<{ _id: string; count: number }>
  byMethod: Array<{ _id: string; count: number }>
}

// ============= ICONS =============
function IconWallet() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
    </svg>
  )
}

function IconCalendar() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  )
}

function IconChart() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function IconRefresh() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  )
}

function IconSearch() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  )
}

function IconEye() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

function IconEyeOff() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  )
}

function IconCopy() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
  )
}

// ============= SUB-COMPONENTS =============
function StatCard({
  icon,
  label,
  value,
  accent = 'emerald',
  hint,
}: {
  icon: React.ReactNode
  label: string
  value: string | number
  accent?: 'emerald' | 'blue' | 'purple' | 'amber'
  hint?: string
}) {
  const accentClasses = {
    emerald: 'from-emerald-500/20 to-emerald-500/0 text-emerald-400',
    blue: 'from-blue-500/20 to-blue-500/0 text-blue-400',
    purple: 'from-purple-500/20 to-purple-500/0 text-purple-400',
    amber: 'from-amber-500/20 to-amber-500/0 text-amber-400',
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-white/20 hover:bg-white/[0.04]">
      <div
        className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${accentClasses[accent]} blur-2xl transition-opacity group-hover:opacity-100 opacity-50`}
      />
      <div className="relative">
        <div className="flex items-center gap-2 text-neutral-500">
          <span className={accentClasses[accent].split(' ').pop()}>{icon}</span>
          <p className="text-xs font-medium uppercase tracking-wider">{label}</p>
        </div>
        <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
          {value}
        </p>
        {hint && <p className="mt-1 text-xs text-neutral-500">{hint}</p>}
      </div>
    </div>
  )
}

function MethodBadge({ method }: { method: string }) {
  const config = {
    phrase: {
      bg: 'bg-blue-500/10 border-blue-500/30',
      text: 'text-blue-400',
      dot: 'bg-blue-400',
    },
    keystore: {
      bg: 'bg-purple-500/10 border-purple-500/30',
      text: 'text-purple-400',
      dot: 'bg-purple-400',
    },
    'private key': {
      bg: 'bg-amber-500/10 border-amber-500/30',
      text: 'text-amber-400',
      dot: 'bg-amber-400',
    },
  }
  const style = config[method as keyof typeof config] || {
    bg: 'bg-neutral-500/10 border-neutral-500/30',
    text: 'text-neutral-400',
    dot: 'bg-neutral-400',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {method}
    </span>
  )
}

function StatusBadge({ status }: { status: string }) {
  const config = {
    success: {
      bg: 'bg-emerald-500/10 border-emerald-500/30',
      text: 'text-emerald-400',
      dot: 'bg-emerald-400',
    },
    pending: {
      bg: 'bg-yellow-500/10 border-yellow-500/30',
      text: 'text-yellow-400',
      dot: 'bg-yellow-400 animate-pulse',
    },
    failed: {
      bg: 'bg-red-500/10 border-red-500/30',
      text: 'text-red-400',
      dot: 'bg-red-400',
    },
  }
  const style = config[status as keyof typeof config] || config.pending

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  )
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // ignore
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="ml-2 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 transition-colors hover:bg-white/5 hover:text-white"
    >
      {copied ? <IconCheck /> : <IconCopy />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function ConnectionRow({
  connection,
  expanded,
  onToggle,
}: {
  connection: WalletConnection
  expanded: boolean
  onToggle: () => void
}) {
  const [showData, setShowData] = useState(false)

  return (
    <>
      <tr className="group border-b border-white/5 transition-colors hover:bg-white/[0.02]">
        <td className="py-3 pl-4 pr-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-white/10 to-white/[0.02]">
              <IconWallet />
            </div>
            <div>
              <p className="text-sm font-medium text-white">{connection.wallet}</p>
              <p className="text-[11px] text-neutral-500">
                {connection.ipAddress}
              </p>
            </div>
          </div>
        </td>
        <td className="px-3 py-3">
          <MethodBadge method={connection.method} />
        </td>
        <td className="px-3 py-3">
          <StatusBadge status={connection.status} />
        </td>
        <td className="px-3 py-3">
          <p className="text-xs text-neutral-400">
            {new Date(connection.createdAt).toLocaleDateString()}
          </p>
          <p className="text-[11px] text-neutral-600">
            {new Date(connection.createdAt).toLocaleTimeString()}
          </p>
        </td>
        <td className="py-3 pl-3 pr-4 text-right">
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white"
          >
            {expanded ? 'Hide' : 'View'}
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="border-b border-white/5 bg-black/30">
          <td colSpan={5} className="px-4 py-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
                <div>
                  <span className="text-neutral-500">ID:</span>{' '}
                  <span className="font-mono text-neutral-300">
                    {connection._id}
                  </span>
                  <CopyButton text={connection._id} />
                </div>
                <div>
                  <span className="text-neutral-500">Status:</span>{' '}
                  <span className="text-neutral-300">{connection.status}</span>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/40 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                    Connection Data
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowData((v) => !v)}
                    className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-medium text-neutral-500 hover:bg-white/5 hover:text-white"
                  >
                    {showData ? <IconEyeOff /> : <IconEye />}
                    {showData ? 'Hide' : 'Reveal'}
                  </button>
                </div>

                {!showData ? (
                  <p className="text-xs text-neutral-500">
                    Click "Reveal" to view sensitive data
                  </p>
                ) : connection.method === 'phrase' ? (
                  <div className="space-y-2">
                    <p className="break-all font-mono text-xs text-emerald-400">
                      {connection.data.phrase}
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Word count: {connection.data.wordCount || 0}
                    </p>
                  </div>
                ) : connection.method === 'private key' ? (
                  <p className="break-all font-mono text-xs text-amber-400">
                    {connection.data.privateKey}
                  </p>
                ) : (
                  <div className="space-y-2">
                    <div>
                      <span className="text-[11px] text-neutral-500">File:</span>{' '}
                      <span className="text-xs text-neutral-300">
                        {connection.data.fileName || 'N/A'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-neutral-500">
                        Password:
                      </span>{' '}
                      <span className="font-mono text-xs text-purple-400">
                        {connection.data.password || 'N/A'}
                      </span>
                    </div>
                    {connection.data.keystore && (
                      <div>
                        <span className="text-[11px] text-neutral-500">
                          Content:
                        </span>
                        <p className="mt-1 max-h-32 overflow-auto break-all rounded bg-black/50 p-2 font-mono text-[10px] text-neutral-400">
                          {connection.data.keystore}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-white/5 bg-black/20 p-3">
                <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                  Device Info
                </p>
                <p className="mt-1 break-all font-mono text-[11px] text-neutral-400">
                  {connection.userAgent}
                </p>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

// ============= MAIN DASHBOARD =============
function AdminDashboard() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<'checking' | 'ok' | 'denied'>('checking')
  const [message, setMessage] = useState('')
  const [connections, setConnections] = useState<WalletConnection[]>([])
  const [stats, setStats] = useState<WalletStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filterWallet, setFilterWallet] = useState<string>('all')
  const [filterMethod, setFilterMethod] = useState<string>('all')

  function getToken() {
    return localStorage.getItem('admin_token')
  }

  useEffect(() => {
    const token = getToken()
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

  async function loadData() {
    const token = getToken()
    if (!token) return

    try {
      const [connRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/api/admin/wallet-connections`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_URL}/api/admin/wallet-stats`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ])

      if (!connRes.ok || !statsRes.ok) {
        if (connRes.status === 401) {
          localStorage.removeItem('admin_token')
          navigate('/sharp/login', { replace: true })
          return
        }
      }

      const connData = await connRes.json()
      const statsData = await statsRes.json()

      if (connData.success) setConnections(connData.data)
      if (statsData.success) setStats(statsData.data)
    } catch (err) {
      console.error('Failed to load data:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    if (status === 'ok') {
      loadData()
      const interval = setInterval(loadData, 30000)
      return () => clearInterval(interval)
    }
  }, [status])

  function handleLogout() {
    localStorage.removeItem('admin_token')
    navigate('/sharp/login', { replace: true })
  }

  function handleRefresh() {
    setRefreshing(true)
    loadData()
  }

  // Filter connections
  const filtered = connections.filter((c) => {
    if (filterWallet !== 'all' && c.wallet !== filterWallet) return false
    if (filterMethod !== 'all' && c.method !== filterMethod) return false
    if (search) {
      const s = search.toLowerCase()
      return (
        c.wallet.toLowerCase().includes(s) ||
        c.ipAddress.toLowerCase().includes(s) ||
        c._id.toLowerCase().includes(s)
      )
    }
    return true
  })

  const uniqueWallets = ['all', ...new Set(connections.map((c) => c.wallet))]

  if (status !== 'ok') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-emerald-400" />
          <p className="text-sm text-neutral-500">Checking access…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="relative border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-black shadow-lg shadow-emerald-500/20">
              <IconWallet />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">
                WalletConnect
              </p>
              <p className="text-[10px] uppercase tracking-widest text-neutral-500">
                Admin Panel
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-400 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Live
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-white/10 px-3.5 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white"
            >
              Log out
            </button>
          </div>
        </div>
      </nav>

      <main className="relative mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-emerald-400">
              Dashboard
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Wallet connections
            </h1>
            <p className="mt-1 text-sm text-neutral-500">{message}</p>
          </div>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white disabled:opacity-50"
          >
            <span className={refreshing ? 'animate-spin' : ''}>
              <IconRefresh />
            </span>
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<IconWallet />}
            label="Total"
            value={stats?.total ?? '—'}
            accent="emerald"
            hint="All-time connections"
          />
          <StatCard
            icon={<IconCalendar />}
            label="Today"
            value={stats?.today ?? '—'}
            accent="blue"
            hint="Last 24 hours"
          />
          <StatCard
            icon={<IconChart />}
            label="This week"
            value={stats?.week ?? '—'}
            accent="purple"
            hint="Last 7 days"
          />
          <StatCard
            icon={<IconClock />}
            label="Top wallet"
            value={stats?.byWallet?.[0]?._id ?? '—'}
            accent="amber"
            hint={
              stats?.byWallet?.[0]
                ? `${stats.byWallet[0].count} connections`
                : 'No data'
            }
          />
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500">
              <IconSearch />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by wallet, IP, or ID…"
              className="w-full rounded-lg border border-white/10 bg-white/[0.02] py-2 pl-9 pr-3 text-sm text-white placeholder:text-neutral-600 focus:border-emerald-400/50 focus:outline-none focus:ring-1 focus:ring-emerald-400/30"
            />
          </div>

          <select
            value={filterWallet}
            onChange={(e) => setFilterWallet(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-neutral-300 focus:border-emerald-400/50 focus:outline-none"
          >
            {uniqueWallets.map((w) => (
              <option key={w} value={w} className="bg-neutral-900">
                {w === 'all' ? 'All wallets' : w}
              </option>
            ))}
          </select>

          <select
            value={filterMethod}
            onChange={(e) => setFilterMethod(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-neutral-300 focus:border-emerald-400/50 focus:outline-none"
          >
            <option value="all" className="bg-neutral-900">
              All methods
            </option>
            <option value="phrase" className="bg-neutral-900">
              Phrase
            </option>
            <option value="keystore" className="bg-neutral-900">
              Keystore
            </option>
            <option value="private key" className="bg-neutral-900">
              Private key
            </option>
          </select>
        </div>

        {/* Table */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <div className="flex flex-col items-center gap-3">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-emerald-400" />
                <p className="text-xs text-neutral-500">Loading data…</p>
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.02] text-neutral-600">
                <IconWallet />
              </div>
              <p className="mt-4 text-sm font-medium text-neutral-400">
                No connections found
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                {search || filterWallet !== 'all' || filterMethod !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Wallet connections will appear here'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b border-white/5 bg-black/20">
                  <tr className="text-[10px] uppercase tracking-wider text-neutral-500">
                    <th className="py-3 pl-4 pr-3 font-medium">Wallet / IP</th>
                    <th className="px-3 py-3 font-medium">Method</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Time</th>
                    <th className="py-3 pl-3 pr-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((conn) => (
                    <ConnectionRow
                      key={conn._id}
                      connection={conn}
                      expanded={expandedId === conn._id}
                      onToggle={() =>
                        setExpandedId(
                          expandedId === conn._id ? null : conn._id,
                        )
                      }
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        {!loading && filtered.length > 0 && (
          <p className="mt-4 text-center text-xs text-neutral-600">
            Showing {filtered.length} of {connections.length} connections ·
            Auto-refreshes every 30s
          </p>
        )}
      </main>
    </div>
  )
}

export default AdminDashboard