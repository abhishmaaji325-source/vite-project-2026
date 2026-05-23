import {useState} from "react";
function App(){
  const[count,setCount]=useState (0)
  return(
    <div className="container">
    <h1>Counter App</h1>
    <div className="count">{count}</div>
    <div className="buttons">
      <button className="btn increase" onClick={()=>setCount(count+1)}>
      +
      </button>
      <button className="btn decrease" onClick={()=>setCount(count-1)}>
        -
      </button>
      <button className="btn reset" onClick={()=>setCount(0)}>
        Reset
      </button>
      

    </div>
    </div>
  )
}
export default App