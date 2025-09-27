import React from 'react'
import { MdOutlineMessage } from "react-icons/md";

function Button(props) {
  return (
    
      
      <button
  className={` rounded-sm h-7 p-5 mt-2 cursor-pointer flex justify-center items-center ${
    props.isoutline
      ? 'bg-white border-2 border-zinc-800 text-black'
      : 'gap-2  bg-black text-white'
  }      
       ${
        props.val ? 'w-40 ml-auto ' : 'w-full'

       }
  `}
>
  {props.icon}
  {props.text}
</button>

   
  )
}

export default Button
