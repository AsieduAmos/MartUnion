import React from 'react'
import Image from 'next/image'
import bagsHills from '../public/images/bagsHills.png'
import Desktop from '../public/images/Desktop.jpg'
import Link from 'next/link'

const Hero = () => {
  return (
    <>
    <div className='grid lg:grid-cols-2 grid-cols-1 mx-6 mt-10'>
      <div className='bg-green-950 lg:h-90 h-130 pl-14 flex w-206'>
        <div>
          <h2 className='text-white lg:text-3xl text-5xl font-bold lg:pt-16 pt-20 lg:mb-2 mb-4  '>Find What You Love,</h2>
          <h2 className='text-orange-600 lg:text-4xl text-6xl font-bold lg:mb-2 mb-4 '> Get It Fast</h2>
          <p className='text-white lg:text-xs text-2xl lg:mb-20 mb-18'>Quality You Can Count On. Prices You Will Love.</p>
          <Link href="" className='bg-orange-700 hover:bg-orange-800 lg:py-3 py-6 lg:px-5 px-7 text-white lg:text-xs text-2xl
           lg:font-semibold font-bold rounded-lg'>
          EXPLORE COLLECTION
          </Link>
        </div>
        <Image className='lg:w-80 w-105 lg:h-90 h-115 lg:my-2 my-4 ml-2' src={bagsHills} alt='' />
      </div>
      <div className=' lg:h-90 h-130 lg:w-165 w-206 '>
        <Image className='w-full h-full' src={Desktop} alt=''/>

      </div>
      
    </div>
    <div className='bg-amber-100 lg:h-16 h-40 lg:w-330 w-206 mx-6 lg:mt-2 mt-6 rounded-lg flex lg:gap-20 gap-5 text-green-950 lg:text-sm text-3xl 
       lg:font-bold font-extrabold lg:py-6 py-10 lg:px-70 px-10 shadow-xl'>
        <p>Zero Hassle</p>
        <p>Premium Quality</p>
        <p>24/7 Suport</p>
        <p>Best Prices</p>
        <p>Fast Delivery</p>

    </div>
   
   </>
  )
}

export default Hero