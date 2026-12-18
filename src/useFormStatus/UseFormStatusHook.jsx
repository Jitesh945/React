import React from 'react'
import {useFormStatus} from 'react-dom'

function SubmitButton(){
    const {pending}=useFormStatus()
    return(
    <div>
        <button disabled={pending}>
        {pending?"submiting...":"submit"}
        </button>
    </div>
    )
}
async function formAction(formdata) {
        await new Promise((resolve)=>setTimeout(resolve,5000))   
    const  Text=formdata.get('data')
     alert("Submitted Data:- " + Text)
}
export const UseFormStatusHook = () => {
  return (
        <form action={formAction}>
            <input type='text' name='data' placeholder="Enter Text Here."/>
            <SubmitButton/>
        </form>
  )
}
