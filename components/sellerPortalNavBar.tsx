import React from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'
import Link from 'next/link'

const SellerPortalNavBar = () => {
  return (
    <>
       <nav>
      <div className='fixed top-0 left-0 z-50 bg-white shadow-2xl w-full lg:h-18 md:h-26 h-38 
      border-b border-green-200'>
        
          
          <div className='flex  '>
           <Link href='/'>
              <Image className='lg:flex hidden lg:w-10 w-20 lg:h-10 h-20 lg:my-4 my-10 ml-20' src={icon} alt='' />
           </Link>
           <Link href='/'>
             <p className='lg:my-6 md:my-8 my-10 lg:ml-4 ml-12 lg:font-extrabold font-black 
                 lg:text-2xl md:text-5xl text-6xl text-orange-600'>
               Mart<span className='text-green-900'>Union</span>
             </p>  
           </Link>
          </div>
          
        

      </div>
     </nav>
      
    </>
  )
}

export default SellerPortalNavBar