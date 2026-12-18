import { useState } from 'react'
import one from '../assets/1.png'
import Two from '../assets/2.png'
import Three from '../assets/3.png'
import Four from '../assets/4.png'
import Five from '../assets/5.png'
import Six from '../assets/6.png'
import Vid from '../assets/Dice3.gif'
export default  function Dice(){
    const [dise,setDise]=useState(one)
    const [show,setShow]=useState(false)

    const rollDice=async()=>{
        setShow(true)
        setTimeout(() => {
            setShow(false)
        }, 750);
    }
    const Round=()=>{
    const result=Math.floor(Math.random()*6)+1
    console.log('result',result)
    rollDice()

    switch (result) {
        case 1:
            setDise(one)
            break;
         case 2:
            setDise(Two)
            break;
         case 3:
            setDise(Three)
            break;
         case 4:
            setDise(Four)
            break;
         case 5:
            setDise(Five)
            break;
        case 6:
            setDise(Six)
            break;
    
        default:
            break;
    }
    }
    return (
        <div style={{display:'flex', flexDirection:'column' ,justifyContent:'center',alignItems:'center'}}>
            {show? <img   src={Vid} style={{height:100,width:100, marginTop:'20px'}} /> :(<img src={dise} style={{height:100,width:100, marginTop:'20px'}}/>)}
        <button style={{marginTop:'20px'}}onClick={Round}>
            Roll
        </button>
        </div>
    )
}