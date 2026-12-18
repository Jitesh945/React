import React, { Suspense, use } from 'react'

const Message=new Promise((resolve)=>setTimeout(() => {
        resolve("Welcome......")
}, 3000));
export const UseHookPromise = () => {
    const msg=use(Message)
  return (
    <div>
        <h1>Message:{msg}</h1>
        </div>
  )
}
