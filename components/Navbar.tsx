import React from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'


const Navbar = () => {
  return (
    <>
     <nav>
      <div className='bg-white shadow-2xl lg:w-full w-217 lg:h-18 h-40'>
        <div className='flex'>
          <Image className='lg:w-10 w-20 lg:h-10 h-20 lg:my-4 my-10 ml-22' src={icon} alt='' />
          <p className='lg:my-6 my-12 lg:ml-4 ml-6 font-extrabold lg:text-2xl text-5xl  text-orange-600'>Mart<span className='text-green-900'>Union</span> </p>  
        </div>
        
      </div>
     </nav>
    </>
  )
}

export default Navbar