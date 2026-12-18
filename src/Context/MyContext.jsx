import { createContext } from "react";

export const Mycontext=createContext()

export const UserContext=({children})=>{

    const User={
        name:'Jitesh',
        Course:'MCA'
    }
    return(
    <Mycontext.Provider value={{User}}>
        {children}
    </Mycontext.Provider>
)
}
