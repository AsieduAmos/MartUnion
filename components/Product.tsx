import React from 'react'
import Image from 'next/image'
import GhanaSlippers from '../public/images/GhanaSlippers.jpg'

const Product = () => {
  return (


    <>
        <div className='bg-white lg:h-90 h-130 pl-14 lg:mt-10 mt-14 mx-1 lg:w-337 w-213'>
            <h2 className='text-green-950 lg:text-5xl text-7xl font-extrabold text-center lg:mt-10 mt-16 '>
                Products
            </h2>
            <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 px-12 mt-16 mb-10'>
                <div className='shadow-2xl bg-white w-60 '>
                    <Image 
                    src={GhanaSlippers} alt='Ghana Made Slippers For Men'  
                    className='mx-auto w-full h-60'
                    />
                    <p className='text-center lg:text-base md:text-2xl text-4xl text-green-950 lg:font-bold font-light mt-4'>
                        Ghana Made Slippers For Men
                    </p>
                </div>
            
        </div>
    </div>
    </>
  )
}

export default Product