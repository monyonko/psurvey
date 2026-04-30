import {React, useState, useEffect} from "react";

import { GlobalContextState } from "./context";
import { useNavigate } from "react-router";


export default function Category(){
    const [choice, setChoice] = useState();
    const [ready, setReady] = useState(false);  
    const navigate = useNavigate();
    const {
        clientDispatch
    } = GlobalContextState();

    useEffect(()=>{
        setReady(false);
    }, [])
    useEffect(()=>{
        clientDispatch({
            type:"IDENTIFY",
            payload: choice
        })
    },[choice, clientDispatch])
    useEffect(()=>{
        if(ready === true){
            navigate('/botstatus');
        }
    }, [ready, navigate])
    function onChangeValue(event) {
        event.preventDefault();
        let option = event.target.value;
        if (option !== "")
        {
            setChoice(option);
            setReady(true);
        }
      }
    //   console.log(choice);
    //   console.log(clientType);
    
        return(
            <div className="optionSection">
                <div className="catOptions">
                    <h1> Choose a category </h1>
                    <div className="options">
                        <div className="item" onChange={onChangeValue} >
                            <input type="radio" name="category" value="client" /> Client (those not in the medical field) <br/>
                            <input type="radio" name="category" value="doctor" /> Medical Practitioner<br/>
                            <input type="radio" name="category" value="facility" /> Facility <br/>   
                        </div>
                    </div> 
                </div>
                
                                     
            </div>
        )
}