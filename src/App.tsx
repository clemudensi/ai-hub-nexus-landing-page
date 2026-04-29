import { Navbar, Footer } from '@/components/layout'
import {
  Hero,
  Services,
  Benefits,
  UseCases,
  Process,
//   Testimonials,
//   Contact,
} from '@/components/sections'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <UseCases />
        <Process />
        {/* <Testimonials />
        <Contact /> */}
      </main>
      <Footer />
    </div>
  )
}

export default App
