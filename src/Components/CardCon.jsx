import { useEffect, useState } from "react";
function CardCon(){
    
   const[count,setCount]=useState(0);
   useEffect(()=>{
        console.log("Arrow function renderd")
    },[count])
    return(
       <div className="card card-body">
       
        <h2>{count}</h2>
        <button className="btn btn-primary" onClick={()=>{setCount(count+1)}}>click me</button>

       </div>
    )
}
export default CardCon;