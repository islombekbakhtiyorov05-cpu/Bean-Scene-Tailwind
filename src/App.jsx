import React from 'react'
import Navbar from './Components/Navbar'
import { BrowserRouter } from 'react-router-dom'
import Hero from './Components/Hero'
import Main1 from './Components/Main1'
import Main2 from './Components/Main2'
import Feedback from './Components/Feedback'
import Different from './Components/Different'
import Amazing from './Components/Amazing'
import Footer from './Components/Footer'

const App = () => {
  return (
   <BrowserRouter>
   <Navbar/>
   <Hero/>
   <Main1/>
   <Main2/>
   <Different/>
   <Amazing/>
   <Feedback/>
   <Footer/>
   </BrowserRouter>
  )
}

export default App