import React from 'react'
import RightCard from '../Section2/RightCard'
const RightContent = () => {

  const values = [{num:"1",p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores odit excepturi repellat at necessitatibus.",btn:"satisfied" },
              {num:"2",p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores odit excepturi repellat at necessitatibus.",btn:"underserved"},
              {num:"3",p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores odit excepturi repellat at necessitatibus.",btn:"Underbanked"},
              {num:"2",p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores odit excepturi repellat at necessitatibus.",btn:"underserved"},
              {num:"2",p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores odit excepturi repellat at necessitatibus.",btn:"underserved"},
  ]
  return (
    <div className=' h-full w-full flex justify-center items-center overflow-x-auto '>
       <div className='flex gap-8'>
         {values.map(function(value){
            return<RightCard 
            num = {value.num} 
            p = {value.p}
            btn = {value.btn} />
         })}
       </div>
    </div>
  )
}

export default RightContent