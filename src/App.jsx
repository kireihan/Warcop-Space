import React from 'react'
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'

import LoginPage from './pages/LoginPage'
import KatalogPage from './pages/KatalogPage'
import StatusPesananPage from './pages/StatusPesananPage'
import KelolaMenuPage from './pages/KelolaMenuPage'
import PesananMasukPage from './pages/PesananMasukPage'
import RiwayatPesananPage from './pages/RiwayatPesananPage'
import CustomerNavbar from './components/CustomerNavbar'
import StaffLayout from './components/StaffLayout'

// Route guard: requires login
function RequireAuth({ role }) {
  const { state } = useApp()
  if (!state.currentUser) return <Navigate to="/login" replace />
  if (role && state.currentUser.role !== role) {
    // Redirect to appropriate home
    if (state.currentUser.role === 'staff') return <Navigate to="/staff/pesanan" replace />
    return <Navigate to="/menu" replace />
  }
  return <Outlet />
}

// Customer layout wrapper
function CustomerLayout() {
  return (
    <div className="min-h-screen bg-coffee-cream">
      <CustomerNavbar />
      <Outlet />
    </div>
  )
}

// Staff layout wrapper
function StaffLayoutWrapper() {
  return (
    <StaffLayout>
      <Outlet />
    </StaffLayout>
  )
}

function AppRoutes() {
  const { state } = useApp()

  return (
    <Routes>
      {/* Root redirect */}
      <Route
        path="/"
        element={
          state.currentUser
            ? state.currentUser.role === 'staff'
              ? <Navigate to="/staff/pesanan" replace />
              : <Navigate to="/menu" replace />
            : <Navigate to="/login" replace />
        }
      />

      {/* Auth */}
      <Route path="/login" element={
        state.currentUser
          ? state.currentUser.role === 'staff'
            ? <Navigate to="/staff/pesanan" replace />
            : <Navigate to="/menu" replace />
          : <LoginPage />
      } />

      {/* Customer routes */}
      <Route element={<RequireAuth role="pelanggan" />}>
        <Route element={<CustomerLayout />}>
          <Route path="/menu" element={<KatalogPage />} />
          <Route path="/status" element={<StatusPesananPage />} />
        </Route>
      </Route>

      {/* Staff routes */}
      <Route element={<RequireAuth role="staff" />}>
        <Route element={<StaffLayoutWrapper />}>
          <Route path="/staff/menu" element={<KelolaMenuPage />} />
          <Route path="/staff/pesanan" element={<PesananMasukPage />} />
          <Route path="/staff/riwayat" element={<RiwayatPesananPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  )
}
