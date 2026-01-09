import { useEffect,useState } from "react";


export const TodoData=()=>{
    const [dateTime,setDateTime]=useState("");
 //   date time
useEffect(()=>{
 const interval=setInterval(()=>{
//date time
const now=new Date();
const formatDate=now.toLocaleDateString();
const formatTime=now.toLocaleTimeString();

setDateTime(`${formatDate}-${formatTime}`)

},1000) 
return ()=>clearInterval(interval);
},[])

    return(
        <h3 className="date-time"> {dateTime}</h3>
 
    )
}