import React from 'react'
import {useState} from 'react'

const App = () => {
    const [num,setNum] = useState(10);
    function changenum(){
        
        setNum(num+1)
        if(num==20){
            alert("Stop please");
        }
    }
    function decNum(){
        
        setNum(num-1)
        if(num==0){
            alert("Stop please....");
        }
    }
  return (
    <div>
        <h1>{num}</h1>
      <button onClick={changenum}>Increase</button>
       <button onClick={decNum}>Decrease</button>
    </div>
  )
}

export default App
