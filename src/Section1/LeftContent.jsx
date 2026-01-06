import React from 'react'
 import {MoveUpRight} from "lucide-react";
const LeftContent = () => {
  return (
    <div className='relative   w-2/4  '>
        <div className='  flex  flex-col gap-4'>
            <h3 className='text-3xl font-bold '>Prospective <br/> Customer <br/> Segmentation</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias tenetur, quibusdam nisi vero fugiat sed eveniet temporibus? Similique volupta tempora quae.</p>
            <MoveUpRight className='absolute bottom-0 size-[50px]'/>
        </div>
    </div>
  )
}

export default LeftContent