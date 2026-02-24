import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useLanguageStore } from './stores/languageStore'
import Layout from './components/layout/Layout'
import AdminLayout from './components/layout/AdminLayout'
import Home from './pages/public/Home'
import Menu from './pages/public/Menu'
import Reservations from './pages/public/Reservations'
import About from './pages/public/About'
import Contact from './pages/public/Contact'
import Reviews from './pages/public/Reviews'
import AdminDashboard from './pages/admin/Dashboard'
import MenuManagement from './pages/admin/MenuManagement'
import OrderManagement from './pages/admin/OrderManagement'
import ReservationManagement from './pages/admin/ReservationManagement'
import StaffManagement from './pages/admin/StaffManagement'
import Analytics from './pages/admin/Analytics'

function App() {
  const { language } = useLanguageStore()
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="reviews" element={<Reviews />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="menu" element={<MenuManagement />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="reservations" element={<ReservationManagement />} />
          <Route path="staff" element={<StaffManagement />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
