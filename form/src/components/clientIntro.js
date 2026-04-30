import {React, useState, useEffect, useCallback} from "react";
import { useNavigate } from "react-router";




export default function ClientIntroduction(){
    const [next, setIsNext] = useState(false);
    const navigate = useNavigate();
    const whatsNext = useCallback(() => {
        if (next === true){
            navigate("/botstatus")
        }
   
    }, [next, navigate]);
   
    useEffect(()=>{
        whatsNext()
    }, [next, whatsNext]);
    function handleClick(){
        setIsNext(true);
    };


    return(
        <div className="firstPage">
            <div className="introduction">
            <p>Hello, this survey is from <a href="https://www.karelatech.com">Karela</a>, a startup that is aimed at connecting clients with medical service providers.
            We would like to hear your views on the accessibility of medical specialist services in your region, your experience on
            medical documents storage, health monitoring, appointment sessions and lastly, pet health . 
            <br/><br/>This survey should
            take around 5 - 7 minutes and your responses are completely anonymous. 
            <br/><br/>The survey can only be taken once per category.</p>
            </div>
            <button onClick={handleClick}>Proceed to survey</button>
        </div>
    )
}