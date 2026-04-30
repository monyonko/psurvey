import React, {useEffect, useState} from "react";
import { GlobalContextState } from "./context";

import {v4 as uuidv4} from 'uuid';
import {AES} from "crypto-js";


export default function FacilityDetails(props) {
    const [facility, setFacility] = useState();
    const [location, setLocation] = useState();
    const [regNo, setRegNo] = useState();
    const [email, setEmail] = useState();
    const [ isNext, setIsNext] = useState(false);
    const [ numb, setNumber] = useState();
    const message = "Please input a valid email";
    let generatedIdentification;

    const{
        clientState: clientType,
        userDispatch

    } = GlobalContextState();
    // const getData = async () => {
    //     const res = await axios.get("https://api.ipify.org/?format=json");
    //     // console.log(res.data);
    //     // console.log(res.data.ip);
    //     setIP(res.data.ip);
    // };


    useEffect(()=>{
        userDispatch({
            type: "MY_EMAIL",
            payload: email,
        })
    }, [isNext, email, userDispatch]);

    function encryptEmail(user){
        return AES.encrypt(JSON.stringify(user), 'lgPklH6)1Ijw').toString();
    }
    function recordFacility(event){
        event.preventDefault();
        if (event.target.value !== ""){
            setFacility(event.target.value);
        }
        
    }
    function generateId(){
        return uuidv4();
    }
    generatedIdentification = generateId();
    function recordLocation(event){
        event.preventDefault();
        if (event.target.value !== ""){
            setLocation(event.target.value);
        }
        
    }
    function recordEmail(event){
        event.preventDefault();
        if (event.target.value !== ""){
            setEmail(event.target.value);
        }
        
    }
    function validateEmail(item) 
    {
        const mailformat = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
        if (item.match(mailformat))
        {
            return (true)
        }
            alert(message);
    }
    function handleSubmit(event){
        event.preventDefault();
        if (!location){
            alert("Location required");
        }
        if (!email){
            alert("Email required");

        }
        if (!facility){
            alert("Facility name required");
        }
        if (!regNo){
            setRegNo("blank");
        }
        if (email){
            if (email.length > 15){
                if (validateEmail(email) === true){
                    sendInfo(email);
                };
            }
        }
       
    }
    async function sendInfo(){
        let response = await fetch('https://www.survey.karelatech.com/93c044cf-0483-422f-92ad-0de2534d56e7/createFacility', {
            method: 'POST',
            mode: "cors",
            redirect:"error",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                "type":clientType,
                "email": email,
                "location": location,
                "facility": facility,
                "regNo": numb,
                "id":generatedIdentification,
                "sth" : process.env.ENCRYPT_KEY,
        })
        })
        let p = await response.json();
        if (p.status === 200){
            setIsNext(true);
        }
        else if(p.status === 500){
            alert(p.message)
        }
        else{
            alert(p.message);
        }
    }

    function recordNumber(event){
        event.prevent.Default();
        if (event.target.value !== ""){
            setNumber(encryptEmail(event.target.value));
        }

    }

    return(
        <div className="medicDetails">
            <form className="mainEnclosing" onSubmit={handleSubmit}>
   
                <div className="formContents">
                    <label>Facility Name</label><br/>
                    <input type="text" onChange={recordFacility}/>
                </div>
               
                <div className="formContents">
                <label>Location</label><br/>
                <input type="text" onChange={recordLocation}/>
                </div>

                <div className="formContents">
                <label>Email</label><br/>
                <input type="text" onChange={recordEmail}/>
                </div>

                <div className="formContents">
                    <label>Registration Number</label><br/>
                    <input type="text" onChange={recordNumber}/><br/>
                    <p>The registration field is entirely optional. The number will be used to validate the position taken by the repondent.</p>
                </div>
                <input type="submit" className="submitkk submitField"/>
            
            </form>
           
        </div>
    )
}
