import React, {useState, useEffect} from "react";
import { GlobalContextState } from "./context";
import axios from "axios";
import {v4 as uuidv4} from 'uuid';


export default function Client(){
    const choice = "client";
    const [ip, setIP] = useState("");
    const [click, setClick] = useState(false);
    const {
        clientState: clientType,
        userDispatch, 
        clientDispatch
    } = GlobalContextState();
    let generatedIdentification;
    const getData = async () => {
        const res = await axios.get("https://api.ipify.org/?format=json");
        setIP(res.data.ip);
    };

    useEffect(() => {
        //passing getData method to the lifecycle method
        getData();
    }, []);
    // useEffect(()=>{
    //     if (click === true){
    //         qDispatch({
    //             type:"INCREMENT",
    //             payload: click
    //         })
    //     }
    // }, [click]);
    useEffect(()=>{
        userDispatch({
            type: "MY_EMAIL",
            payload: choice,
        })
    }, [click, userDispatch]);
    useEffect(()=>{
        clientDispatch({
            type:"IDENTIFY",
            payload: choice
        })
    })

    function generateId(){
        return uuidv4();
    }
    generatedIdentification = generateId();



    function handleClick(event){
        event.preventDefault();
        verify(ip);
    }
    async function verify(){
        let response = await fetch('/baruapepe/', {
            method: 'POST',
            mode: "cors",
            redirect:"error",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({"email": ip,
            "id":generatedIdentification,
            "type":clientType,
            })
        })
        // if (!response.ok){
        //     console.log("Error");
        // }
        let p = await response.json();
        //console.log(p);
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
    // console.log(ip);
    // console.log(clientType);

    return(
        <div className="encloseDetails">
            <div className="innerEnclosure">
                <p>The responses under this section are grouped under the client category. This refers to individuals who are not
                part of the medical fraternity.</p>
                
                <input type="submit" className="submitField" value="GO"/>
            </div>
            <form onSubmit={handleClick}>
                <div name="">
                    <label>Email</label>
                    <input className="inputField" type="email" />
                </div>
                <input className="submitField" type="submit"/>
            </form>
        </div>
    )
}