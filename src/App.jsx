import { useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import About from './Pages/About'
import Gallery from './Pages/Gallery'
import ContactForm from './Forms/ContactForm'
import Event from './Components/Event'



function App() {
  const [count, setCount] = useState(0)

  return (
 <>
 <HashRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/contact" element={<ContactForm/>} />
    <Route path="/event" element={<Event/>} />

    <Route path="/gallery" element={<Gallery/>} />


  </Routes>
  <Footer/>
 </HashRouter>
 </>
  )
}

export default App
