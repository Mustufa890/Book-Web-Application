import React from 'react'

const Card = ({books}) => {
  return (
  <div className=' text-white grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4'>
  {books.map((book,index)=>(
  <div key={index} className='flex flex-col items-center  p-4 rounded shadow'>{book.author_name}
<img
className='w-58 h-73  mb-2'
  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} alt={book.title}
 
/>
<br />
  <h4 className='text-center text-sm font-semibold'>{book.title}</h4>
 <p className='font-bold'>{book.first_publish_year}</p>
<h4>{book.numFound}</h4>
  </div>  
  ))}  
  </div>
  )
}

export default Card