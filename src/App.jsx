import { useState } from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Services from './component/Services'
import About from './component/About'
import Pricing from './component/Pricing'
import { Contact } from 'lucide-react'
import Contacts from './component/Contact'
import Footer from './component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Pricing />
      <Contacts />
      <Footer />

    </>
  )
}

export default App
