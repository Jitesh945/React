//  UseActionState With  Previous and formData  Demo
import {useActionState} from 'react'
  const handleSubmit=async(prevState,formData)=>{
    await new Promise((resolve)=>setTimeout(() => {
        resolve()
    }, 2000))
    const name=formData.get('name')
    const email=formData.get('email')

    if(!email || !email.includes("@"))
    {
      return {...prevState,success:false,message:"Invalide Email Formate"}
    }
    else{
       return {success:true,message:"Form Submit successfully",name:name,email:email}
    }
  }
export const UseActionState = () => {
    const [state,formAction,isPending]=useActionState(handleSubmit,{success:null,message:null,name:null,email:null})
  return (
    <div>
      <form action={formAction}>
      <input type="text" name="name"/>
      <input type="text" name="email"/>
      <button disabled={isPending}>
        {isPending?"Submitting...":'Submit'}
      </button>
      <p style={{color:state.success?'blue':'red'}}>{state.message}</p>
      {state.success? (<span>Name:{state.name}, Email:{state.email}</span>) : ""}
      
      </form>
    </div>
  )
}
