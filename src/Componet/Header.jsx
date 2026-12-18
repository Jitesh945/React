import { useNavigate } from 'react-router-dom';
import { Lazy } from '../LazyLoading/Lazy';
import {SuspenseLoading} from '../SuspenseLoading/Suspense';
import UseActions from '../UseActions/UseActions';
import { UseActionState } from '../UseActions/UseActionState';
import { UseFormStatusHook } from '../useFormStatus/UseFormStatusHook';
import { UseOptimistic } from '../UseOptimisticHook/UseOptimistic';
import UseTransitions from '../UseTransition/UseTransitions';
export default function Header(){
    const navigate=useNavigate();
    const comp=[
        {label:'SuspenseLoading',com:SuspenseLoading,Url:'/suspense'},
        {label:'LazyLoading',com:Lazy,Url:'/lazy'},
        {label:'UseTransitions',com:UseTransitions,Url:'/transition'},
        {label:'UseActions',com:UseActions,Url:'/action'},
        {label:'UseActionState',com:UseActionState,Url:'/actionstate'},
        {label:'UseOptimistic',com:UseOptimistic,Url:'/optimistic'},
        {label:'UseFormStatusHook',com:UseFormStatusHook,Url:'/formstatus'},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
        {label:'UseTransitions',com:UseTransitions},
    ]
    return(
            <div>
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-evenly',border:'2px solid black',backgroundColor:'#faf8f7',marginTop:'10px'}}>
                    {comp.map((item,ind)=>(
                        <nav key={ind} style={{display:'flex',padding:'5px',cursor:'pointer',}}>
                            <span onClick={()=>navigate(item.Url)}>{item.label}</span>
                            {/* <p onClick={()=>navigate(item.Url)}>component:{item.label}</p> */}
                        </nav>
                    ))}
                </div>
            </div>
    )
}