import { Outlet } from 'react-router-dom'
import { useScrollTop } from '../../hooks/useScrollTop'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFAB from './WhatsAppFAB'

export default function Layout() {
  useScrollTop()

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-14 md:pt-16">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
