import {useState,useTransition} from 'react'
export default  function UseTransitions(){
    const [text,setText]=useState("")
    const [isPending,StartTransition]=useTransition()

    const handleChange=(e)=>{
        StartTransition(()=>{
            setText(e.target.value);
        })
    }

    return (
        <>
        <input value={text} onChange={handleChange}/><br/>
        <p> Search Result: {isPending ? "Loding...." : (<span>{text}</span>)}</p>
        </>
    )
}