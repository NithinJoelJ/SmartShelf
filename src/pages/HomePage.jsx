import { useAuth } from '../contexts/AuthContext'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import Inventory from '../components/Inventory'
import Alerts from '../components/Alerts'
import Footer from '../components/Footer'

export default function HomePage() {
  const { user, logout } = useAuth()

  return (
    <>
      <Header user={user} logout={logout} />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Inventory />
        <Alerts />
      </main>
      <Footer />
    </>
  )
}