import { useEffect, useState } from "react"

export default function App(){

  const[count,setCount] = useState(0);

  useEffect(()=>{
    const interval = setInterval(()=>{
      setCount(count=>count+1);
    },3000)

    return()=>{
      clearInterval(interval);
    }
  },[count]);
  return(
    <>
   
    <h1>Count {count}</h1>
    <button onClick={()=>setCount(count=> count+1)} >Increasing</button>
    </>
  )
}