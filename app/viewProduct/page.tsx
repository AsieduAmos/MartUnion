import React from 'react'
import Image from 'next/image'


const viewProduct = () => {
  return (
<>
    <div className=' text-center items-center grid grid-cols-3 lg:w-3/4 w-full lg:h-14 h-18 border-y 
        border-green-600 lg:ml-15 mb-4 mt-6 '>
        <div >
           product image
        </div>
        <div className='text-center lg:text-lg text-xl text-green-900 lg:font-semibold 
             font-bold '>
              GH₵200.00
           
        </div>
        <div>
            <button type="submit"
            className="bg-red-600 text-white lg:py-2 py-3 px-4 hover:bg-red-800 lg:text-sm 
             text-xl transition "
          >
            Delete
          </button>
            
        </div>
        

    </div>
     
</>

  )
}

export default viewProduct