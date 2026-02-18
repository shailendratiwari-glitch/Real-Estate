import React from 'react'
import Navbar from './Navbar'
import { motion } from "framer-motion" // Note: standard import is usually 'framer-motion'

const Header = () => {
  return (
    <div 
      className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden' 
      style={{backgroundImage: "url('/header_img.png')"}}
      id='Header'
    > 
      <Navbar />  

      <motion.div
        initial={{ y: 100, opacity: 0 }}
        transition={{ duration: 1.5 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'
      > 
        <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block max-w-5xl font-semibold pt-20'> 
          Explore homes that fit your dreams
        </h2>

        <div className='flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-16'>
          <a href="#Projects" className='w-full sm:w-auto text-center bg-blue-500 border border-white px-8 py-3 rounded'>
            Explore Projects
          </a>
          <a href="#Contact" className='w-full sm:w-auto text-center bg-black border border-white px-8 py-3 rounded'>
            Contact Us
          </a>
        </div>
      </motion.div>
    </div>
  )
}

export default Header