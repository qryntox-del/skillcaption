import { useEffect, useState } from "react"

export default function App(){
  const[showMSg, SetShowMsg] = useState(false); 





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
   <h1>open you have a message</h1>
    <button onClick={()=>SetShowMsg(!showMSg)}>Click me to see something good</button>

    {showMSg &&(
        <>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita dolore voluptas dolores. Ea cum nam, aspernatur libero molestiae nostrum. Rem quisquam officiis veniam suscipit repellat natus quam aspernatur, doloremque dolores!</p>
      <h1>hello welcome</h1>
      </>
    )}
    <h1>Count {count}</h1>
    <button onClick={()=>setCount(count=> count+1)} >Increasing</button>
    </>
  )
}