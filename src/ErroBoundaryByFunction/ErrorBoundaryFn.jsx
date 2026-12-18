import React from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { UserProfile } from '../ErroBoundary/UserProfile';


function Fallback({error,resetErrorBoundary})
{
      return (
    <div role="alert">
      {/* <p>Something went wrong:</p> */}
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}
export const ErrorBoundaryFn = () => {
  return (
    <div>
        <ErrorBoundary FallbackComponent={Fallback}>
            <UserProfile/>
        </ErrorBoundary>
    </div>
  )
}
