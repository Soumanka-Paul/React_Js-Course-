import React from 'react'
const App = () => {
  function inputChanging(val){
    console.log(val);
  }
  return (
    <div>
      <input  onChange={function(elem){
        inputChanging(elem)
      }}  type="text" placeholder='Enter Name' />
    </div>
  )
}

export default App
