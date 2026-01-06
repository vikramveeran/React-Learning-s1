import React from 'react'
import RightCard from '../Section2/RightCard'
const RightContent = () => {
  return (
    <div className='bg-blue-400 h-full w-full flex justify-center items-center'>
       <div className='flex gap-4'>
        <RightCard />
        <RightCard />
        <RightCard />
       </div>
    </div>
  )
}

export default RightContent