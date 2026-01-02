import React, { useState } from 'react'
import axios from 'axios'

//  async function getData(){
//   const response= await fetch('https://jsonplaceholder.typicode.com/todos/1')
//   console.log(response);
// }

 const [data , setData] = useState([]);

const App = () => {
   const getData = async ()=>{
    const response =  await axios.get('https://jsonplaceholder.typicode.com/todos/users');
      setData(response.data);
   }
  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
         {data.map(function(){
            return <h3>Hello</h3>
         })}
      </div>
    </div>
  )
}

export default App
