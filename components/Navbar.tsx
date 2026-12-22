"use client"
import React, {useState} from 'react'
import Image from 'next/image'
import icon from '../public/images/icon.png'
import AcountIcon1 from '../public/images/AcountIcon1.png'
import Link from 'next/link'


const Navbar = () => {

const [isOpen, setIsOpen] = useState(false);

  return (
    <>
     <nav>
     
      <div className='fixed top-0 left-0 z-50 bg-white shadow-2xl w-full lg:h-18 md:h-26 h-38 border-b border-green-200 '>
        
        <div className='flex gap-5'>
          {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden lg:ml-0 ml-6">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-green-900 hover:text-black hover:bg-gray-100 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="h-14 md:h-14 w-14 md:w-14 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-14 md:h-14 w-14 md:w-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
          {/* Logo Section */}
        <div className='flex   '>
          <Image className='lg:flex hidden lg:w-9 w-20 lg:h-9 h-20 lg:my-4 my-10 ml-20' src={icon} alt='' />
          <p className='lg:my-6 md:my-8 my-10 lg:ml-4 ml-2 lg:font-extrabold font-black lg:text-2xl md:text-5xl text-6xl text-orange-600'>
            Mart<span className='text-green-900'>Union</span>
          </p>  
        </div>
        </div>
         
          {/* Desktop Navigation */}
        <div className='flex justify-center items-center lg:mt-[-58px] md:mt-[-85px] mt-[-110px]'>
          <ul className='hidden lg:flex items-center justify-center lg:gap-6 gap-6  lg:text-base text-4xl font-normal 
               text-green-900 ml-80 '> 
            <Link href='/'>
             <li>
               Home
             </li>
            </Link>
            <Link href='/products'>
             <li>
               Products
             </li>
            </Link>
            <Link href='/about'>
             <li>
               Contact
             </li>
            </Link>
            <Link href='/contact'>
             <li>
               About Us
             </li>
            </Link>
           
         </ul>

         <div className='flex gap-26 lg:ml-0 ml-180 '>
            <div className='lg:flex hidden'>
              <Link href='/sellerPortal'
                 className='text-white bg-orange-600 hover:bg-orange-800 lg:text-sm text-4xl lg:font-normal font-bold
                rounded-2xl lg:ml-44 ml-90 py-2 px-3 transition '>
               Seller Portal
            </Link>
            </div>
            
             <Link href='/'>
            <div className='flex font-semibold'>
             <Image className='lg:w-8 md:w-14 w-20 lg:h-8 md:h-14 h-20' src={AcountIcon1} alt='' />
             <p className='mt-1 lg:flex hidden'>Account</p>
            </div>
            </Link>
         </div>
        </div> 

          {/* Mobile Dropdown Menu */}
         {isOpen && (
        <div className=" lg:hidden id=mobile-menu bg-green-950 w-98 h-500 text-white border-t border-gray-100
              shadow-inner mt-2 md:text-2xl text-4xl font-medium ">
           <div className=" px-10 pt-10 md:space-y-8 space-y-14 flex flex-col ">
            <Link href="/sellerPortal" className="text-white bg-orange-600 rounded-xl py-4 px-2 md:w-40 w-60 mt-6 " 
            onClick={() => setIsOpen(false)}>Seller Portal</Link>
            <Link href="/" className=" " 
            onClick={() => setIsOpen(false)}>Home</Link>
             <Link href="/products" className=" " 
            onClick={() => setIsOpen(false)}>Products</Link>
             <Link href="/" className=" " 
            onClick={() => setIsOpen(false)}>Contact</Link>
             <Link href="/" className=" " 
            onClick={() => setIsOpen(false)}>About Us</Link>
              
           </div>

        </div>
      )}
        

           
        
      </div>
     </nav>
    </>
  )
}

export default Navbar