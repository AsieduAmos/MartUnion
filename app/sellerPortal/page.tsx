import Link from 'next/link'
import React from 'react'

const sellerPortal = () => {
  return (
<>
    <div className="flex flex-col md:flex-row h-screen w-full ">
         
          {/* Left Sidebar: Links List */}
        <aside className="w-full md:w-1/3 lg:w-1/6 bg-white border-r border-green-700 pt-4 pl-6 overflow-y-auto">
           <nav className="flex flex-col ">
             <a 
              href="/addProduct" 
              target="content-frame" 
              className="p-2 text-green-800 hover:bg-green-800 hover:text-white transition
              hover:border-r-6 border-orange-600 lg:text-sm text-4xl font-light "
           >
              Add Product
             </a>

             <a 
               href="/viewProducts" 
               target="content-frame" 
               className="p-2 text-green-800 hover:bg-green-800 hover:text-white transition
                  lg:text-sm text-4xl font-light hover:border-r-6 border-orange-600"
             >
                View Products
             </a>

             <a 
               href="/orders" 
               target="content-frame" 
               className="p-2 text-green-800 hover:bg-green-800 hover:text-white transition
                  lg:text-sm text-4xl font-light  hover:border-r-6 border-orange-600"
            >
               Orders
             </a>
           </nav>
        </aside>

        {/* Right Panel: Link Content */}
        <main className="flex-1 mt-12 ">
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