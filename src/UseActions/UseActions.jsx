import { useActionState } from "react";
//  UseActionState With Only Previous state Demo
export default function UseActions(){
      const Increment=async(prevcount)=> {
             await new Promise(resolve=>setTimeout(() => {
                resolve()
             }, 5000))
        return prevcount+1
    }
    const [count,formAction,isPending]=useActionState(Increment,1)

    return (
        <>
        <form action={formAction}>
            <p>count: {count}</p>
            <button disabled={isPending}>
                {isPending ? 'Incrementing...' :'Increment'}
            </button>
        </form>
        </>
    )
}