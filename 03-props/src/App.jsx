import React from 'react'
import Card from './components/Card'
function App(){
  return(
    <>
     <div className="parent">
      <Card  user='Soumanka' age={22} />
        <Card  user='Anushka' age={20} />
   </div>
</>
  )
}
export default App