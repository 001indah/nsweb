import React from 'react'
import Hero from './(main)/Hero'
import About from './(main)/About'
import Testimoni from './(main)/Testimoni'
import Pengajar from './(main)/Pengajar'
import Faq from './(main)/Faq'
import Program from './(main)/Program'

const page = () => {
  return (
    <div className='justify-center items-center'>
      <Hero />
      <About />
      <Program />
      <Testimoni />
      <Pengajar />
      <Faq />
    </div>
  )
}

export default page
