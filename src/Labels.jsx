import React from 'react'

function Labels(props) {
  return (
   
     <form className=''>
         <div className='flex mt-4 relative flex-col'>

          <label htmlFor="name" className='absolute -top-2.5 bg-white text-sm left-8'>{props.text}</label>
      <input type="text" name='name'  className={` border-2 rounded-sm ml-2 mr-2 w-[calc(full-2)] px-2  border-zinc-900
      ${
        props.value ?
         'h-30' :
          'h-10'
      }
      `
      } />
         </div>
    </form>
  
     
    
  )
}

export default Labels
