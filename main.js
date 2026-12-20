
import React,{useState,useEffect, useCallback} from "react";
import ReactDOM from "react-dom/client";
function PasswordGenerator(){
    let [Password,setPassword]=useState("");
    let [length,setLength]=useState(7);
    let [charChanged,setcharChanged]=useState(false);
    let [numberChanged,setnumberChanged]=useState(false);

  const generatepassword=useCallback(()=>{
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
     if(charChanged){
         str+="+-)(*&^%$#@!~`{}";
     }
     if(numberChanged){
         str+="0123456789"
     }
     let pass="";
     for(let i=0;i<length;i++){
          pass+=str[Math.floor(Math.random()*str.length)];
     }
     setPassword(pass);
   },[length,charChanged,numberChanged])

    useEffect(()=>{
       generatepassword()
    },[generatepassword])

return (
    <>
    <h1>{Password}</h1>
    <input type="range" min="5" max="50" value={length} onChange={(e)=>{setLength(e.target.value)}}/>Length {length}
    <input type="checkbox" defaultChecked={charChanged} onChange={()=>{setcharChanged(!charChanged)}} />Character
    <input type="checkbox" defaultChecked={numberChanged} onChange={()=>{setnumberChanged(!numberChanged)}}/>Number
    </>
)
}


ReactDOM.createRoot(document.getElementById("root")).render(<PasswordGenerator></PasswordGenerator>)