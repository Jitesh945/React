import  { Suspense, use } from 'react'
import { Mycontext } from '../Context/MyContext'

export const UseHook = () => {
    const {User}=use(Mycontext)
  return (
    <div>
        <Suspense fallback={<div><h1>Information Loading....</h1></div>}>
            <div>
                <p>Name:{User.name}</p>
                <p>Course:{User.Course}</p>
            </div>
        </Suspense>
    </div>
  )
}
