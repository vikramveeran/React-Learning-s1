import React from 'react'


const App = () => {

  function inputChange(val){
     console.log(val);
  }

  return (
    <div>
      <input className='bg-red-200 w-full ' type='text' onChange={function(elem){
         inputChange(elem.target.value)
      }}></input>
    </div>
  )
}

export default App
