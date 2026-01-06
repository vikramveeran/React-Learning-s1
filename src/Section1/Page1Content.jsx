import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = () => {
  return (
    <div className=' w-full h-[660px] p-6 flex justify-between gap-6'>
      <LeftContent />
      <RightContent />
    </div>
  )
}

export default Page1Content
