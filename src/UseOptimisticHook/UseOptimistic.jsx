import  { startTransition, useOptimistic, useState } from 'react'

export const UseOptimistic = () => {
    const [like,setLike]=useState(1)
    const [optimistic,addOptimistic]=useOptimistic(like,(currentState,newState)=>currentState+newState);

    const handleLike=()=>{
        startTransition(async()=>{
            addOptimistic(1);
            await new Promise((resolve)=>setTimeout(() => {
                   resolve()
            }, 3000))
            setLike((prev)=>prev+1)
        })
    }
  return (
    <div>
        <p>Like: {optimistic}</p>
        <button onClick={handleLike}>Give Like👍</button>
    </div>
  )
}
