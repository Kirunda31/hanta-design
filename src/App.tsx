import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PlaceholderPage from './pages/PlaceholderPage'
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

const AdminLoginPage = lazy(() => import('./admin/AdminLoginPage'))
const AdminResetPasswordPage = lazy(() => import('./admin/AdminResetPasswordPage'))
const AdminPlaceholderPage = lazy(() => import('./admin/AdminPlaceholderPage'))
const AdminLayout = lazy(() => import('./admin/AdminLayout'))
const DashboardPage = lazy(() => import('./admin/DashboardPage'))
const AdminContentPage = lazy(() => import('./admin/AdminContentPage'))
const ProtectedRoute = lazy(() => import('./admin/ProtectedRoute'))

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<Suspense fallback={<Loading />}><ServicesPage /></Suspense>} />
        <Route path="/projects" element={<Suspense fallback={<Loading />}><ProjectsPage /></Suspense>} />
        <Route path="/projects/:slug" element={<Suspense fallback={<Loading />}><ProjectDetailPage /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<Loading />}><AboutPage /></Suspense>} />
        <Route path="/contact" element={<Suspense fallback={<Loading />}><ContactPage /></Suspense>} />
      </Route>
      <Route path="/admin/login" element={<Suspense fallback={<Loading />}><AdminLoginPage /></Suspense>} />
      <Route path="/admin/reset-password" element={<Suspense fallback={<Loading />}><AdminResetPasswordPage /></Suspense>} />
      <Route element={<Suspense fallback={<Loading />}><ProtectedRoute /></Suspense>}>
        <Route path="/admin" element={<Suspense fallback={<Loading />}><AdminLayout /></Suspense>}>
          <Route index element={<Suspense fallback={<Loading />}><DashboardPage /></Suspense>} />
          <Route path="content" element={<Suspense fallback={<Loading />}><AdminContentPage /></Suspense>} />
          <Route path="*" element={<Suspense fallback={<Loading />}><AdminPlaceholderPage /></Suspense>} />
        </Route>
      </Route>
      <Route path="*" element={<PlaceholderPage title="Page not found" description="The page you’re looking for may have moved or no longer exists." />} />
    </Routes>
  )
}

function Loading() {
  return <div className="grid min-h-screen place-items-center text-sm text-charcoal/60">Loading…</div>
}

export default App
