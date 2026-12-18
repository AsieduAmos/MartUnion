import React from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'
import Link from 'next/link'

const SellerPortalNavBar = () => {
  return (
    <>
       <nav>
      <div className='fixed top-0 left-0 z-50 bg-white shadow-3xl lg:w-full w-217 lg:h-18 h-40 
         border-b border-green-900 '>
        
          
          <div className='flex  '>
           <Link href='/'>
              <Image className='lg:w-10 w-20 lg:h-10 h-20 lg:my-4 my-10 ml-20' src={icon} alt='' />
           </Link>
           <Link href='/'>
             <p className='lg:my-6 my-12 lg:ml-4 ml-6 font-extrabold lg:text-2xl text-5xl text-orange-600'>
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