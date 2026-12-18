import {SuspenseLoading } from './SuspenseLoading/Suspense'
import { Lazy } from './LazyLoading/Lazy'
import UseTransitions from './UseTransition/UseTransitions'
import UseActions from './UseActions/UseActions'
import {UseActionState} from './UseActions/UseActionState'
import Dice from './Dice/Dice'
import { UseOptimistic } from './UseOptimisticHook/UseOptimistic'
import{UseFormStatusHook} from './useFormStatus/UseFormStatusHook'
import ErrorBoundary from './ErroBoundary/ErroBoundary'
import { UserProfile } from './ErroBoundary/UserProfile'
import { ErrorBoundaryFn } from './ErroBoundaryByFunction/ErrorBoundaryFn'
import { UseHook } from './UseHookWithContext/UseHook'
import { UseHookPromise } from './UseHookWithPromise/UseHookPromise'
import { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './Componet/Header'

export const App = () => {
  return (
    <div>
      <Routes>
        <Route element={<Header/>} path={'/'}/>
        <Route element={<SuspenseLoading/>} path={'/suspense'}/>
        <Route element={<Lazy/>} path={'/lazy'}/>
        <Route element={<UseTransitions/>} path={'/transition'}/>
        <Route element={<UseActions/>} path={'/action'}/>
        <Route element={<UseActionState/>} path={'/actionstate'}/>
        <Route element={<UseOptimistic/>} path={'/optimistic'}/>
        <Route element={<UseFormStatusHook/>} path={'/formstatus'}/>
        {/* <Route element={<SuspenseLoading/>} path={'/suspense'}/> */}
      </Routes>
      {/* <SuspenseLoading/>
      <Lazy/>
       <UseTransitions/>
      <UseActions/>
      <UseActionState/>
      <Dice/>
      <UseOptimistic/>
      <UseFormStatusHook/>
      <ErrorBoundary>
        <UserProfile/>
      </ErrorBoundary>
      <ErrorBoundaryFn/>
      <UseHook/>
      <Suspense fallback={<div><h1>Loading.....</h1></div>}>
      <UseHookPromise/>
      </Suspense> */}
    </div>
  )
}
