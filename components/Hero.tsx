import React from 'react'
import Image from 'next/image'
import bagsHills from '../public/images/bagsHills.png'
import Desktop from '../public/images/Desktop.jpg'
import Link from 'next/link'

const Hero = () => {
  return (
    <>
    <div className='grid grid-cols-2 mx-6 mt-10'>
      <div className='bg-green-950 h-90 pl-14 flex'>
        <div>
          <h2 className='text-white text-3xl font-bold pt-16 mb-2  '>Find What You Love,</h2>
          <h2 className='text-orange-600 text-4xl font-bold mb-2 '> Get It Fast</h2>
          <p className='text-white text-xs mb-14'>Quality You Can Count On. Prices You Will Love.</p>
          <Link href="" className='bg-orange-700 py-3 px-5 text-white text-xs font-semibold rounded-lg'>
          EXPLORE COLLECTION
          </Link>
        </div>
        <Image className='w-80 h-90 my-2 ml-2' src={bagsHills} alt='' />
      </div>
      <div className=' h-90 '>
        <Image className='w-full h-full' src={Desktop} alt=''/>

      </div>
      
    </div>
    <div className='bg-amber-100 h-16 mx-6 mt-2 rounded-lg flex gap-20 text-green-950 text-sm 
       font-bold py-6 px-70 shadow-xl'>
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