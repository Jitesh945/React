import { lazy, Suspense } from 'react'
const Cars=lazy(()=>import('./Car'))
export const Lazy = () => {
  return (
    <div>
        <Suspense fallback={<div>loading......</div>}>
            <Cars/>
        </Suspense>
    </div>
  )
}
