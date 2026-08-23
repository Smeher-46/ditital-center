import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/sections/Hero'
import Overview from './components/sections/Overview'
import Services from './components/sections/Services'
import CustomerSegments from './components/sections/CustomerSegments'
import Packages from './components/sections/Packages'
import Investment from './components/sections/Investment'
import Dashboard from './components/sections/Dashboard'
import BreakEven from './components/sections/BreakEven'
import Roadmap from './components/sections/Roadmap'
import WhyUs from './components/sections/WhyUs'
import Workflow from './components/sections/Workflow'
import RiskManagement from './components/sections/RiskManagement'
import About from './components/sections/About'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-paper dark:bg-navy-950">
        <Navbar />
        <main>
          <Hero />
          <Overview />
          <Services />
          <CustomerSegments />
          <Packages />
          <Investment />
          <Dashboard />
          <BreakEven />
          <Roadmap />
          <WhyUs />
          <Workflow />
          <RiskManagement />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
