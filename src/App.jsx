import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import GuestsPage from './pages/GuestsPage'
import ReservationsPage from './pages/ReservationsPage'
import RoomsPage from './pages/RoomsPage'
import LocalsPage from './pages/LocalsPage'
import InventoryPage from './pages/InventoryPage'
import ExpensesPage from './pages/ExpensesPage'
import PettyCashPage from './pages/PettyCashPage'
import ReportsPage from './pages/ReportsPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="huespedes" element={<GuestsPage />} />
        <Route path="reservas" element={<ReservationsPage />} />
        <Route path="habitaciones" element={<RoomsPage />} />
        <Route path="locales" element={<LocalsPage />} />
        <Route path="inventario" element={<InventoryPage />} />
        <Route path="gastos" element={<ExpensesPage />} />
        <Route path="caja-chica" element={<PettyCashPage />} />
        <Route path="reportes" element={<ReportsPage />} />
        <Route path="administracion" element={<AdminPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
