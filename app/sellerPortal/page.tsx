import SellerPortalNavBar from '@/components/SellerPortalNavBar'
import  Link from 'next/link'
import React from 'react'


const sellerPortal = () => {


  return (
<>
    <SellerPortalNavBar />
    <div className="flex flex-col md:flex-row lg:mt-18 md:mt-28 mt-30 h-screen w-full ">

      <div className='lg:hidden md:hidden flex  justify-center'>
         <nav className="flex flex-col ">
             <Link
              href="/addProduct" 
              target="content-frame" 
              className="px-16 py-3 text-white bg-green-900 transition text-xl font-light 
               border-l-10 border-orange-600 "
           >
              Add Product
             </Link>

             <Link 
               href="/viewProduct" 
               target="content-frame" 
               className="px-16 py-3 text-white bg-green-900 transition text-xl font-light my-3 
               border-l-10 border-orange-600 "
             >
                View Products
             </Link >

             <Link 
               href="/orders" 
               target="content-frame" 
               className="px-16 py-3 text-white bg-green-900 transition text-xl font-light
               border-l-10 border-orange-600 "
            >
               Orders
             </Link >
           </nav>
       
      </div>
         
          {/* Left Sidebar: Links List */}
        <aside className="lg:flex md:flex hidden w-full md:w-1/3 lg:w-1/6 bg-white border-r border-green-700 pt-6 pl-6 overflow-y-auto">
           <nav className="flex flex-col ">
             <Link
              href="/addProduct" 
              target="content-frame" 
              className="p-2 text-green-800 hover:bg-green-800 hover:text-white transition
                  lg:text-sm text-xl font-light hover:border-r-6 border-orange-600"
           >
              Add Product
             </Link>

             <Link 
               href="/viewProduct" 
               target="content-frame" 
               className="p-2 text-green-800 hover:bg-green-800 hover:text-white transition
                  lg:text-sm text-xl font-light hover:border-r-6 border-orange-600"
             >
                View Products
             </Link >

             <Link 
               href="/orders" 
               target="content-frame" 
               className="p-2 text-green-800 hover:bg-green-800 hover:text-white transition
                  lg:text-sm text-xl font-light  hover:border-r-6 border-orange-600"
            >
               Orders
             </Link >
           </nav>
        </aside>

        {/* Right Panel: Link Content */}
        <main className="flex-1 mt-4 ">
           <iframe 
             name="content-frame" 
             src="/addProduct" 
             className=" w-full h-screen "
            title="Link Preview"
            ></iframe>
       </main>

    </div>

    
</>
  )
}

export default sellerPortal