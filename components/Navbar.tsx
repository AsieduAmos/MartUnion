import React from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'


const Navbar = () => {
  return (
    <>
     <nav>
      <div className='bg-white shadow-2xl w-full h-18'>
        <div className='flex'>
          <Image className='w-10 h-10 my-4 ml-22' src={icon} alt='' />
          <p className='my-6 ml-4 font-extrabold text-2xl text-orange-600'>Mart<span className='text-green-900'>Union</span> </p>  
        </div>
        
      </div>
     </nav>
    </>
  )
}

export default Navbar