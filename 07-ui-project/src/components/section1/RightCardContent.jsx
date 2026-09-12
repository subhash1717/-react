import React from 'react'
import { ArrowRight } from 'lucide-react';

const RightCardContent = (props) => {
    console.log(props.color)
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
            <h2 className='bg-white rounded-full font-semibold h-12 w-12 flex justify-center items-center text-xl'>{props.id+1}</h2>
            <div>
                <p className='text-xl leading-normal text-white mb-10'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et blanditiis minus explicabo, reprehenderit cumque enim?
                </p>
            
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className='  font-medium px-8 py-2 rounded-full '>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=' font-medium px-4 py-2 rounded-full'><ArrowRight /> </button>
            </div>
            </div>
        </div>
  )
}

export default RightCardContent