import {React, useEffect, useState} from "react";
import { GlobalContextState } from "./context";
import {v4 as uuidv4} from 'uuid';
//import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Verification(props){
    //console.log(props.props);
    //const navigate = useNavigate();
    // const receivedCategory = props.props;
    const [click, setClick] = useState(false);
    const [ip, setIP] = useState("");
    const [ color, setColor] = useState('blue');
    const choice = 'client';
    let generatedIdentification;
    //const [nextSection, setNextSection] = useState(false);
   
    const {
        userDispatch, 
        clientDispatch
    } = GlobalContextState();
    const getData = async () => {
        const res = await axios.get("https://api.ipify.org/?format=json");
        setIP(res.data.ip);
    };
    useEffect(()=>{
        userDispatch({
            type: "MY_EMAIL",
            payload: ip,
        })
    }, [click, ip, userDispatch]);
    useEffect(()=>{
        clientDispatch({
            type:"IDENTIFY",
            payload: choice
        })
    }, [clientDispatch]);
   
    useEffect(()=>{
        getData();
    }, [color]);
    
    function handleSubmit(event){
        event.preventDefault();
        (color === 'blue') ? setColor('green') : setColor('blue');
        getData();
        verify(ip);
    }
    function generateId(){
        return uuidv4();
    }
    generatedIdentification = generateId();
    
    async function verify(item){
        let response = await fetch('baruapepe/', {
            method: 'POST',
            mode: "cors",
            redirect:"error",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({"email": ip,
            "id":generatedIdentification,
            "type":choice,
            })
        })
          
        let p = await response.json();
        if (p.status === 200){
            setClick(true);
        }
        else if(p.status === 500){
            alert(p.message);
            
        }
        else{
            alert(p.message);
        }
       
    }
        
   
    
    

    return(
        <div className="encloseDetails">
            <form onSubmit={handleSubmit} className="innerEnclosure">
                <p>The responses under this section are grouped under the client category. This refers to individuals who are not
                part of the medical fraternity.</p>
                
                <input type="submit" className="submitField" value="GO"/>
            </form>
        </div>
        
        
    )

    
   
}