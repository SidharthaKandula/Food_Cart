import Navbar from './components/Navbar'
import Hero from './components/Hero/hero'
import Services from './components/services'
import Banner from './components/Banner'


function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
      <Navbar />
      <Hero/>
      <Services/>
      <Banner/>
    </div>
  )
}

export default App
