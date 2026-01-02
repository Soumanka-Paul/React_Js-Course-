import React from "react"

function Card(props){
    return(
        <>
          
                <div className="card">
                  <img src="https://cdn.pixabay.com/photo/2025/05/21/15/34/snow-mountain-9614087_1280.jpg" alt="" />
                <h2>{props.user}  {props.age}</h2>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
                <button>View Profile</button>
               </div>
            
        
        </>
    )
}
export default Card