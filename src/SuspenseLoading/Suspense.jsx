import { Suspense } from 'react'

let isLoading=false

const Result=new Promise((resolve)=>{
      setTimeout(()=>{
        isLoading=true;
          resolve("")
      },5000)
    })
function Child (){
  if(!isLoading){
    throw Result;
  }
  return <div>Welocome</div>
}
export const SuspenseLoading = () => {
  return (
    <div>
        <Suspense fallback={<div>Loading......</div>}>
            <Child/>
        </Suspense>
    </div>
  )
}
