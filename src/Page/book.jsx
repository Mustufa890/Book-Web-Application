import React, { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import image3 from '../assets/image3.png'
import axios from 'axios'
import Card from '../Component/card'
import { motion } from 'motion/react'
const Book = () => {
    const [loading,setLoading] = useState (false)
    const [search,setSearch] = useState("")
    const [books,setBooks] = useState([])

    const getdata = async () => {
      if(!search) return;
      try {
      setLoading(true)  
    const res = await axios.get(`https://openlibrary.org/search.json?q=${search}`);
     console.log(res.data);
     setBooks((res.data.docs))
     setLoading(false)   
      } catch (error) {
        console.log(error);
      }    
    }
   useEffect(()=>{
   getdata() 
   },[]) 
  return (
  <>
  <motion.div className='sec1 justify-items-center'>
  <img className='w-43 mt-4 ' src={logo} alt='' />
     <h1 className='text-6xl font-bold text-center text-white mt-7'>Book Store</h1>
     <p className='text-center text-amber-50'>With crystal balls, hares and trolls  can you uncover 
         the <br /> Ravenclaw character using only a  handful of helpful emojis?…</p>  
  <img className='rounded-full h-65  lg:w-2xl md:w-2xl sm:w-2xs mt-6 ' src={image3} alt='' />


 
<div className='flex items-center justify-center p-5'>
  <div className='rounded-lg p-5'>
    <div className='flex'>
      <div className='flex w-10 items-center justify-center rounded-tl-lg rounded-bl-lg border-r border-gray-200 bg-white p-5'>
        <svg viewBox='0 0 20 20' aria-hidden='true' className='pointer-events-none absolute w-5 fill-gray-500 transition'>
          <path d='M16.72 17.78a.75.75 0 1 0 1.06-1.06l-1.06 1.06ZM9 14.5A5.5 5.5 0 0 1 3.5 9H2a7 7 0 0 0 7 7v-1.5ZM3.5 9A5.5 5.5 0 0 1 9 3.5V2a7 7 0 0 0-7 7h1.5ZM9 3.5A5.5 5.5 0 0 1 14.5 9H16a7 7 0 0 0-7-7v1.5Zm3.89 10.45 3.83 3.83 1.06-1.06-3.83-3.83-1.06 1.06ZM14.5 9a5.48 5.48 0 0 1-1.61 3.89l1.06 1.06A6.98 6.98 0 0 0 16 9h-1.5Zm-1.61 3.89A5.48 5.48 0 0 1 9 14.5V16a6.98 6.98 0 0 0 4.95-2.05l-1.06-1.06Z'></path>
        </svg>
      </div>
      <input type='text' className='max-w-full] bg-white pl-2 text-base font-semibold outline-0' value={search} placeholder='Search Books' onChange={(e) => setSearch(e.target.value)}/>
      <button onClick={getdata} >Search</button>
    </div>
    {loading && <span className='loader mt-6'></span>}

  </div>
</div>
<Card books={books} />
  </motion.div>
  </>  
  )
}

export default Book