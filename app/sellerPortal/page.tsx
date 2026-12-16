import Link from 'next/link'
import React from 'react'

const sellerPortal = () => {
  return (
<>
    <div className="flex flex-col md:flex-row h-screen w-full bg-gray-100">
         
          {/* Left Sidebar: Links List */}
        <aside className="w-full md:w-1/3 lg:w-1/6 bg-white border-r border-gray-200 p-4 overflow-y-auto">
           <nav className="flex flex-col ">
             <a 
              href="/addProduct" 
              target="content-frame" 
              className="p-2 rounded-lg text-green-800 hover:bg-green-900 hover:text-white
                  lg:text-sm text-4xl font-normal transition"
           >
              Add Product
             </a>

             <a 
               href="/viewProducts" 
               target="content-frame" 
               className="p-2 rounded-lg text-green-800 hover:bg-green-900 hover:text-white
                  lg:text-sm text-4xl font-normal transition"
             >
                View Products
             </a>

             <a 
               href="/orders" 
               target="content-frame" 
               className="p-2 rounded-lg text-green-800 hover:bg-green-900 hover:text-white
                  lg:text-sm text-4xl font-normal transition"
            >
               Orders
             </a>
           </nav>
        </aside>

        {/* Right Panel: Link Content */}
        <main className="flex-1 ">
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