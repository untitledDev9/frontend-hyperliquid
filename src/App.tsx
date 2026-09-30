import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ScrollToTop from './components/ScrollToTop'
import WalletModal from './components/WalletModal'
import PageLoader from './components/PageLoader'
import './utils/telegramTest'
import './utils/telegramDebug'

const Markets = lazy(() => import('./pages/Markets'))
const Networks = lazy(() => import('./pages/Networks'))
const Overview = lazy(() => import('./pages/docs/Overview'))
const ConnectWallet = lazy(() => import('./pages/docs/ConnectWallet'))
const SupportedWallets = lazy(() => import('./pages/docs/SupportedWallets'))
const Disconnecting = lazy(() => import('./pages/docs/Disconnecting'))
const WalletPermissions = lazy(() => import('./pages/docs/WalletPermissions'))
const Troubleshooting = lazy(() => import('./pages/docs/Troubleshooting'))
const FAQ = lazy(() => import('./pages/docs/FAQ'))
const Security = lazy(() => import('./pages/docs/Security'))
const Glossary = lazy(() => import('./pages/docs/Glossary'))
const Roadmap = lazy(() => import('./pages/docs/Roadmap'))
const Changelog = lazy(() => import('./pages/docs/Changelog'))
const Contact = lazy(() => import('./pages/docs/Contact'))
const Terms = lazy(() => import('./pages/docs/Terms'))
const Privacy = lazy(() => import('./pages/docs/Privacy'))
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))

function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/networks" element={<Networks />} />

          <Route
            path="/docs"
            element={<Navigate to="/docs/overview" replace />}
          />
          <Route path="/docs/overview" element={<Overview />} />
          <Route path="/docs/connect-wallet" element={<ConnectWallet />} />
          <Route
            path="/docs/supported-wallets"
            element={<SupportedWallets />}
          />
          <Route path="/docs/disconnecting" element={<Disconnecting />} />
          <Route
            path="/docs/wallet-permissions"
            element={<WalletPermissions />}
          />
          <Route path="/docs/troubleshooting" element={<Troubleshooting />} />
          <Route path="/docs/faq" element={<FAQ />} />
          <Route path="/docs/security" element={<Security />} />
          <Route path="/docs/glossary" element={<Glossary />} />
          <Route path="/docs/roadmap" element={<Roadmap />} />
          <Route path="/docs/changelog" element={<Changelog />} />
          <Route path="/docs/contact" element={<Contact />} />
          <Route path="/docs/terms" element={<Terms />} />
          <Route path="/docs/privacy" element={<Privacy />} />

          <Route path="/sharp/login" element={<AdminLogin />} />
          <Route path="/sharp" element={<AdminDashboard />} />
        </Routes>
      </Suspense>
      <WalletModal />
    </>
  )
}

export default App
