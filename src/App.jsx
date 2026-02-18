import React from 'react'
import About from './Components/About'
import './index.css'
import Testimonials from './Components/Testimonials'

import Header from './Components/Header'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import { ToastContainer  } from 'react-toastify';
import Footer from './Components/Footer'
const App = () => {
  return (
    <div className='w-full overflow-hidden'>
    <ToastContainer/>
      <Header/>
      <About/>
      <Projects/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App