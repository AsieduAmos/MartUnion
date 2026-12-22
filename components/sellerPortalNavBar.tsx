import React from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'
import AcountIcon1 from '../public/images/AcountIcon1.png'
import Link from 'next/link'

const SellerPortalNavBar = () => {
  return (
    <>
       <nav>
      <div className='fixed top-0 left-0 z-50 bg-white shadow-2xl w-full lg:h-18 md:h-26 h-22 
      border-b border-green-200'>
        
          
          <div className='flex  '>
           <Link href='/'>
              <Image className='lg:flex hidden lg:w-10 w-20 lg:h-10 h-20 lg:my-4 my-10 ml-20' src={icon} alt='' />
           </Link>
           <Link href='/'>
             <p className='lg:my-6 md:my-8 my-7 lg:ml-4 ml-4 lg:font-extrabold font-black 
                 lg:text-2xl md:text-4xl text-3xl text-orange-600 '>
               Mart<span className='text-green-900'>Union</span>
             </p>  
           </Link>

           <Link href='/'>
            <div className='flex font-semibold lg:ml-160 md:ml-100 ml-36 my-6'>
             <Image className='lg:w-8 md:w-14 w-10 lg:h-8 md:h-14 h-10' src={AcountIcon1} alt='' />
             <p className='mt-1 lg:flex hidden'>Account</p>
            </div>
            </Link>
          </div>

          
      </div>
     </nav>
      
    </>
  )
}

export default SellerPortalNavBar