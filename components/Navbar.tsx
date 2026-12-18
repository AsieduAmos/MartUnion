import React from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'
import AcountIcon1 from '../public/images/AcountIcon1.png'
import Link from 'next/link'


const Navbar = () => {
  return (
    <>
     <nav>
     
      <div className='fixed top-0 left-0 z-50 bg-white shadow-3xl w-full lg:h-18 h-40 border-b border-green-900'>
        <div className='flex  '>
          <Image className='lg:w-10 w-20 lg:h-10 h-20 lg:my-4 my-10 ml-20' src={icon} alt='' />
          <p className='lg:my-6 my-12 lg:ml-4 ml-6 font-extrabold lg:text-2xl text-5xl text-orange-600'>
            Mart<span className='text-green-900'>Union</span>
          </p>  
        </div>
         
          {/* Desktop Navigation */}
        <div className='flex justify-center items-center lg:mt-[-58px] mt-[-60px]'>
          <ul className='hidden lg:flex items-center justify-center lg:gap-6 gap-6  lg:text-base text-4xl font-normal 
               text-green-900 ml-80 '> 
            <Link href='/'>
             <li>
               Home
             </li>
            </Link>
            <Link href='/products'>
             <li>
               Shop
             </li>
            </Link>
            <Link href='/about'>
             <li>
               About Us
             </li>
            </Link>
            <Link href='/contact'>
             <li>
               Contact
             </li>
            </Link>
           
         </ul>

         <div className='flex gap-26'>
            <div>
              <Link href='/sellerPortal'
                 className='text-white bg-orange-600 lg:text-sm text-4xl lg:font-normal font-bold
                rounded-2xl ml-44 py-2 px-3 '>
               Seller Portal
            </Link>
            </div>
            
             <Link href='/'>
            <div className='flex font-semibold'>
             <Image className='lg:w-8 w-20 lg:h-8 h-20 text-end' src={AcountIcon1} alt='' />
             <p className='mt-1'>Account</p>
            </div>
            </Link>
         </div>
        </div> 

           
        
      </div>
     </nav>
    </>
  )
}

export default Navbar