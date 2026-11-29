import React from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'


const Hero = () => {
  return (
    <>
    <div className='mx-6 mt-10'>
      <div className='bg-green-950 h-80 pl-14 rounded-lg flex'>
        <div>
          <h2 className='text-white text-3xl font-bold pt-16 mb-2  '>Find What You Love,</h2>
          <h2 className='text-orange-600 text-4xl font-bold mb-2 '> Get It Fast</h2>
          <p className='text-white text-xs'>Quality You Can Count On. Prices You Will Love.</p>
        </div>
        <Image className='w-70 h-80 my-4 ml-22' src={icon} alt='' />
      </div>
      
    </div>
    <div className='bg-amber-100 h-16 mx-6 mt-2 rounded-lg flex gap-20 text-green-950 text-sm 
       font-semibold py-6 px-100 shadow-xl'>
        <p>Zero Hassle</p>
        <p>Premium Quality</p>
        <p>24/7 Suport</p>

    </div>
   
   </>
  )
}

export default Hero