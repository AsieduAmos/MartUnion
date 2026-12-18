
import React from 'react'


const addProduct = () => {

  return (
    <>
      <div className='bg-white px-4 lg:mt-2 mt-4 lg:w-100 w-full lg:border-x lg:border-green-500 lg:rounded-lg 
       lg:px-8 md:px-20 py-3 lg:mx-15 mb-12 '>
       
        <form>
          <div>
             <label htmlFor="imageUpload"
             className='text-green-900 text-xl lg:text-base font-medium lg:font-semibold'>
              Product Image
              <br />
              </label>
             <input 
               className="border border-gray-300  w-40 py-4 px-2 bg-white focus:outline-none focus:ring-1 
               focus:border-green-200 lg:text-sm sm:text-sm md:text-xl text-gray-900 mb-3"

               type="file" 
               id="imageUpload" 
               name="image" 
               accept="image/*" 
               required 
  />
          </div>

          <div>
            <label htmlFor="name"
            className='text-green-900 text-xl lg:text-base font-medium lg:font-semibold'
            >
                Product Name
            </label>
            <input 
              className="border border-gray-300 rounded-lg w-full py-2 px-3 bg-white focus:outline-none focus:ring-1 
               focus:border-green-300 lg:text-sm sm:text-sm md:text-xl text-gray-900 mb-3"

              type="text"
              id="name"
              name="name"
              placeholder="Type the product name"
              required />
          </div>

           <div>
            <label htmlFor="Product description"
             className='text-green-900 text-xl lg:text-base font-medium lg:font-semibold'
            >
              Product Description
            </label>

            <textarea
              className="border border-gray-300 rounded-lg w-full py-2 px-3 focus:outline-none focus:ring-1 
              focus:border-green-300 lg:text-sm sm:text-sm md:text-xl text-gray-900 mb-3"

              id="description"
              name="description"
              rows={4}
              placeholder="Type the product description here..."
              required
              
            />
          </div>
        
         <div className='grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-4'>
           <div>
            <label htmlFor="type"
            className='text-green-900 text-xl lg:text-base font-medium lg:font-semibold'
              
            >
              Product Category
            </label>

            <select 
               className="border border-gray-300 rounded-lg w-full py-2 px-3 bg-white focus:outline-none focus:ring-1 
               focus:border-green-300 lg:text-sm sm:text-sm md:text-xl text-gray-900 mb-3"

              id="type"
              name="type"
              required
        >
              <option value="Fashion & Apparel">Fashion & Apparel</option>
              <option value="Computers & Accessories">Computers & Accessories</option>
              <option value="Food & Beverages">Food & Beverages</option>
              <option value="Sports ">Sports & Outdoors</option>
              <option value="Beauty & Personal Care">Beauty & Personal Care</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Phones & Accessories">Phones & Accessories</option>
               <option value="Furniture">Furniture</option>
            </select>
          </div>

          <div>
            <label htmlFor="price"
             className='text-green-900 text-xl lg:text-base font-medium lg:font-semibold'>
              Price (GH₵):
            </label>
            <input 
              className="border border-gray-300 rounded-lg w-full py-2 px-3 bg-white focus:outline-none focus:ring-1 
               focus:border-green-300 lg:text-sm sm:text-sm md:text-xl text-gray-900 mb-3"

              type="number" 
              id="price" 
              name="price"  
              placeholder="Enter the price in GHS"
              required />
          </div>
        </div>

        <div>
            <label htmlFor="name"
            className='text-green-900 text-xl lg:text-base font-medium lg:font-semibold'
            >
                Shop Name
            </label>
            <input 
              className="border border-gray-300 rounded-lg w-full py-2 px-3 bg-white focus:outline-none focus:ring-1 
               focus:border-green-300 lg:text-sm sm:text-sm md:text-xl text-gray-900 mb-3"

              type="text"
              id="name"
              name="name"
              placeholder="Type the Shop name"
              required />
          </div>

          <div>
            <label htmlFor="name"
            className='text-green-900 text-xl lg:text-base font-medium lg:font-semibold'
            >
                Location
            </label>
            <input 
              className="border border-gray-300 rounded-lg w-full py-2 px-3 bg-white focus:outline-none focus:ring-1 
               focus:border-green-300 lg:text-sm sm:text-sm md:text-xl text-gray-900 mb-3"

              type="text"
              id="name"
              name="name"
              placeholder="Type the shop location here"
              required />
          </div>

         

          

          <button type="submit"
            className="bg-green-700 text-white py-2 px-4 rounded-lg hover:bg-green-800 focus:outline-none focus:ring-2 
            focus:ring-green-500 focus:ring-offset-2 lg:text-sm sm:text-sm md:text-xl mt-4 lg:ml-28 md:ml-65 ml-32"
          >
            Add Product
          </button>

           
         
        </form>
      </div>

    </>
  )
}

export default addProduct

