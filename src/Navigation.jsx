import React from 'react'

function Navigation() {
  return (
    <div >
      <nav  className=' items-center justify-between flex  w-full h-12'>
        <div className='ml-10 bg-amber-950 h-11 w-11'>
            <img  src="./24x7.jpg" alt="" />
        </div>
        
            <ul className='flex mr-20 cursor-pointer gap-10'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        
        
       </nav>
    </div>
  )
}

export default Navigation

