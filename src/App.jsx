import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import OurStory from './components/OurStory'
import Contact from './components/Contact'
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <OurStory />
        <Contact />
      </main>
      <Analytics />
    </>
  )
}

export default App
