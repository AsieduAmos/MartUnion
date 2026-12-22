import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import fashionLogo from '../public/images/fashionLogo1.jpg'
import foodLogo from '../public/images/FoodLogo.jpg'
import computer from '../public/images/computer.png'
import sports from '../public/images/sports.png'
import beauty from '../public/images/beauty.jpg'
import agriculture from '../public/images/agriculture.jpg'
import furniture from '../public/images/furniture.jpg'
import phones from '../public/images/phones.jpg'


const ProductCategories = () => {
  return (

 <>
    <div className='bg-stone-100 lg:h-110 md:h-200 sm:h-240 lg:mt-10 mt-14 mx-1 lg:w-337 w-213'>
       <h2 className='text-green-950 lg:text-4xl text-7xl font-extrabold text-center lg:mt-10 mt-20 mb-30 '
       >Product Categories</h2>

       <div className='grid lg:grid-cols-8 md:grid-cols-4 grid-cols-2 gap-4 px-12 mt-16 mb-10'>
         
         <Link href='/products/fashion'>
         <div className='mb-12 '>
              <Image 
              src={fashionLogo} alt='Fashion Logo'  
              className='mx-auto rounded-full h-24 w-24'
              />
              <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
               Fashion & Apparel
               </p>
          </div>
         </Link>

          <Link href='/products/computers'>
          <div className=' mb-12'>
            <Image
             src={computer} alt='Computer and Accessories logo'
             className='mx-auto rounded-full h-24 w-24'
             />
            <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
               Computers & Accessories
            </p>
         </div>
         </Link> 

         <Link href='/products/food'>
          <div className='mb-12 '>
            <Image 
            src={foodLogo} alt='Food Logo'  
            className='mx-auto rounded-full h-28 w-28'
            />
            <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
               Food & Beverages
            </p>
         </div>
         </Link>

         <Link href='/products/sports'>
          <div className=' mb-12 '>
            <Image 
            src={sports} alt='sports logo' 
             className='mx-auto rounded-full h-26 w-26'
            />
            <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
                Sports
            </p>
          </div>
         </Link>

          <Link href='/products/beauty'>
          <div className='mb-12'>
            <Image 
            src={beauty} alt='Beauty and Personal Care logo' 
             className='mx-auto rounded-full h-24 w-24'
            />
            <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
               Beauty & Personal Care
            </p>
          </div>
         </Link>

          
          <Link href='/products/agriculture'>
           <div className='mb-12  '>
            <Image 
            src={agriculture} alt='farmer watering product' 
             className='mx-auto rounded-full h-24 w-24'
            />
            <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
               Agriculture
            </p>
           </div>
          </Link>

          <Link href='/products/phones'>
           <div className='mb-12  '>
            <Image 
            src={phones} alt='phones and accessories' 
             className='mx-auto rounded-full h-24 w-24'
             />
            <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
               Phones & Accessories
            </p>
          </div>
         </Link>

          <Link href='/products/furniture'>
           <div className='mb-12  '>
            <Image 
            src={furniture} alt='living room furniture' 
             className='mx-auto rounded-full h-24 w-24'
             />
            <p className='text-center lg:text-base md:text-2xl text-4xl text-black lg:font-extrabold font-bold mt-4'>
               Furniture
            </p>
            </div>
          </Link>


       </div>
    </div>
    
 </>
  )
}

export default ProductCategories