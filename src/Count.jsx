import { useState } from "react";
function Count(){
   const[count,setCount]=useState(0)
    return(
        <div className="counter-container card card-body">
            <center>
          <h2 id="target">Counter</h2>
<h1>{count}</h1>
          <button className="btn btn-danger text-light" onClick={()=>{setCount(count-1)}}>Minus</button>
          <button onClick={()=>{setCount(count+1)}} className="btn btn-success text-light">Plus</button>
          </center>
        </div>
    )
}
export default Count;