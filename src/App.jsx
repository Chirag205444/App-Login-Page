import React from 'react'
import Navigation from './navigation'
import Cont from './Cont'
import Button from './Button'
import { MdOutlineMessage } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import Labels from './Labels';

function App() {
  return (
    <div className='bg-white w-full h-screen'>
      <Navigation />
    
      <div className='h-30vh mt-10'>
        <Cont />
      </div>
      <div className='flex mt-[1vh]'>
        <div className='h-[calc(100vh-3rem-25vh)]  ml-40 w-1/2 bg-white'>
          <div className='flex justify-start gap-8'>
            <Button 
                text="VIA SUPPORT CHAT" icon={<MdOutlineMessage/>}
            />
           <Button
             text="VIA CALL" icon={<IoCallSharp />}
           /></div> 
           <Button 
             isoutline={true}
             text="VIA EMAIL FORM" icon={<MdOutlineEmail />}
           />
           <Labels text="Name" />
           <Labels text="E-Mail" />
           <Labels text="E-Mail" value={true}/>
             <Button 
               val={true}
             text="SUBMIT" icon=""
           />
        </div>
         <img className='h-[calc(100vh-3rem-27vh)] mr-20 w-1/2' src="./24x7.jpg" alt="" />
      </div>
     
     
      
    </div>
  )
}

export default App

