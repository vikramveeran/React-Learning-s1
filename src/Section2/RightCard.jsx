import React from 'react'

const RightCard = (props) => {
  return (
    <div>
        <div className='relative w-35 h-100 rounded-2xl '>
            <p className='absolute my-5 mx-2 bg-black w-6  px-1.5 text-white rounded-full'>{props.num}</p>
             <p className='absolute text-[11px] my-60 text-white'>{props.p}</p>
             <button className='bg-amber-500 w-25 h-6 absolute bottom-0 my-5 mx-6 rounded-2xl '>{props.btn}</button>
            <img src='https://thumbs.dreamstime.com/z/man-holding-mobile-phone-7600469.jpg' className='h-100 rounded-2xl'></img>
             
        </div>
    </div>
  )
}

export default RightCard
